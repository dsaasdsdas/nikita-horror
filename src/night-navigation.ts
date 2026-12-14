import { Box3, Vector3 } from 'three'

export type Bounds = { minX: number, maxX: number, minZ: number, maxZ: number }
export type WalkSurface = (x: number, z: number, height: number) => number | undefined

export function makeNavigation(bounds: Bounds, blockers: Box3[], start: Vector3, surfaceAt?: WalkSurface) {
  const step = .5
  const radius = .30
  const width = Math.floor((bounds.maxX - bounds.minX) / step) + 1
  const depth = Math.floor((bounds.maxZ - bounds.minZ) / step) + 1

  function open(x: number, y: number, z: number) {
    if (x < bounds.minX || x > bounds.maxX || z < bounds.minZ || z > bounds.maxZ) return false
    return !blockers.some(box => {
      if (box.max.y <= y + .035 || box.min.y >= y + 1.8) return false
      const dx = Math.max(box.min.x - x, x - box.max.x, 0)
      const dz = Math.max(box.min.z - z, z - box.max.z, 0)
      return dx * dx + dz * dz < radius * radius
    })
  }

  function clear(from: Vector3, to: Vector3) {
    const steps = Math.max(1, Math.ceil(from.distanceTo(to) / .10))
    let floor = from.y
    for (let i = 0; i <= steps; i++) {
      const t = i / steps
      const x = from.x + (to.x - from.x) * t
      const z = from.z + (to.z - from.z) * t
      const expected = from.y + (to.y - from.y) * t
      const y = surfaceAt ? surfaceAt(x, z, floor) : expected
      if (y === undefined || Math.abs(y - expected) > .11 || !open(x, y, z)) return false
      floor = y
    }
    return true
  }

  const points: Vector3[] = []
  const cells: number[][] = Array.from({ length: width * depth }, () => [])
  for (let cell = 0; cell < cells.length; cell++) {
    const x = bounds.minX + (cell % width) * step
    const z = bounds.minZ + Math.floor(cell / width) * step
    const heights = new Set<number>()
    if (surfaceAt) {
      for (let hint = 0; hint <= 3.21; hint += .2) {
        const y = surfaceAt(x, z, hint)
        if (y !== undefined) heights.add(y)
      }
    } else heights.add(start.y)
    for (const y of heights) {
      if (!open(x, y, z)) continue
      cells[cell].push(points.length)
      points.push(new Vector3(x, y, z))
    }
  }

  const links: number[][] = points.map(() => [])
  for (let cell = 0; cell < cells.length; cell++) {
    for (const next of [cell % width < width - 1 ? cell + 1 : -1, cell + width]) {
      if (!cells[next]) continue
      for (const a of cells[cell]) {
        for (const b of cells[next]) {
          if (Math.abs(points[a].y - points[b].y) > .26 || !clear(points[a], points[b])) continue
          links[a].push(b)
          links[b].push(a)
        }
      }
    }
  }

  function nearest(position: Vector3, candidates: Iterable<number>, maxDistance: number, connected: boolean) {
    let best = -1
    let distance = maxDistance ** 2
    for (const i of candidates) {
      const candidate = points[i].distanceToSquared(position)
      if (candidate >= distance || (connected && !clear(position, points[i]))) continue
      best = i
      distance = candidate
    }
    return best
  }

  const origin = nearest(start, points.keys(), 1.1, true)
  const reachable = new Set<number>()
  if (origin >= 0) {
    const queue = [origin]
    reachable.add(origin)
    for (let i = 0; i < queue.length; i++) {
      for (const next of links[queue[i]]) {
        if (reachable.has(next)) continue
        reachable.add(next)
        queue.push(next)
      }
    }
  }

  function snap(position: Vector3) {
    const index = nearest(position, reachable, 1.1, true)
    return index >= 0 ? points[index].clone() : undefined
  }

  function route(from: Vector3, to: Vector3): Vector3[] {
    if (clear(from, to)) return [to.clone()]
    const first = nearest(from, reachable, 1.2, true)
    // A player can stand closer to a wall than a full navigation cell.
    // Approach from a reachable point, never append an invalid last segment.
    const exact = nearest(to, reachable, 1.2, true)
    const last = exact>=0 ? exact : nearest(to,reachable,2.1,false)
    if (first < 0 || last < 0) return []

    const previous = new Int32Array(points.length).fill(-1)
    previous[first] = first
    const queue = [first]
    for (let i = 0; i < queue.length && previous[last] < 0; i++) {
      for (const next of links[queue[i]]) {
        if (previous[next] >= 0) continue
        previous[next] = queue[i]
        queue.push(next)
      }
    }
    if (previous[last] < 0) return []
    const path = [points[last]]
    for (let at = last; at !== first;) {
      at = previous[at]
      path.push(points[at])
    }
    path.reverse()
    if(exact>=0)path.push(to)

    const result: Vector3[] = []
    let anchor = from
    let next = 0
    while (next < path.length) {
      let farthest = next
      while (farthest + 1 < path.length && clear(anchor, path[farthest + 1])) farthest++
      anchor = path[farthest]
      result.push(anchor.clone())
      next = farthest + 1
    }
    return result
  }

  return { snap, route, clear, stats: { nodes: points.length, reachable: reachable.size, origin } }
}
