import { createHash } from 'node:crypto'
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const asset = 'wooden_crate_02'
const target = fileURLToPath(new URL(`../public/assets/models/${asset}/`, import.meta.url))
const geometry = `gltf/8k/${asset}/${asset}.bin`
const texture = name => `jpg/1k/${asset}/${asset}_${name}_1k.jpg`

const files = [
  [`${asset}_1k.gltf`, `gltf/1k/${asset}/${asset}_1k.gltf`, 4150, 'a69eb62fd20e6badb6bb56f052930e06'],
  [`${asset}.bin`, geometry, 150064, '08d98507231cdeda1070d1a2d0646254'],
  [`textures/${asset}_diff_1k.jpg`, texture('diff'), 716110, '45bca8f49da9d541e06bc926ab001c81'],
  [`textures/${asset}_nor_gl_1k.jpg`, texture('nor_gl'), 546319, '314226b31765168cd8070898f8a7e18e'],
  [`textures/${asset}_arm_1k.jpg`, texture('arm'), 819577, 'a7537612dbfb7fd25e756074eec5624e'],
]

function matches(bytes, size, hash) {
  return bytes.length === size && createHash('md5').update(bytes).digest('hex') === hash
}

async function getFile([name, source, size, hash]) {
  const path = join(target, name)
  try {
    const existing = await readFile(path)
    if (matches(existing, size, hash)) return { path, bytes: null }
    throw new Error(`Existing file differs from the catalog: ${path}`)
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }

  const url = new URL(source, 'https://dl.polyhaven.org/file/ph-assets/Models/')
  const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(30000) })
  if (!response.ok) throw new Error(`${name}: HTTP ${response.status}`)
  const bytes = Buffer.from(await response.arrayBuffer())
  if (!matches(bytes, size, hash)) throw new Error(`${name}: size or checksum mismatch`)
  return { path, bytes }
}

// Validate the complete package before writing any files. Publish the entry point last.
const downloaded = await Promise.all(files.map(getFile))
for (const { path, bytes } of [...downloaded.slice(1), downloaded[0]]) {
  if (!bytes) continue
  await mkdir(dirname(path), { recursive: true })
  const temporaryPath = `${path}.${process.pid}.tmp`
  await writeFile(temporaryPath, bytes, { flag: 'wx' })
  try {
    await rename(temporaryPath, path)
  } finally {
    await rm(temporaryPath, { force: true })
  }
}
console.log(`Verified ${files.length} files in ${target}`)
