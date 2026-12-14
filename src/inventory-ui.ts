export type QuickItem = { id: string, name: string, count: number } | null
export type PartState = { name: string, state: 'missing' | 'carried' | 'installed' }

const icons: Record<string, string> = {
  frame: '<rect x="3" y="12" width="26" height="7" rx="2"/><circle cx="9" cy="23" r="4"/><circle cx="23" cy="23" r="4"/><path d="M9 12V8h6"/>',
  engine: '<rect x="6" y="9" width="20" height="14" rx="2"/><path d="M9 9V6h14v3M10 13h12M10 16h12M10 19h12"/>',
  wheels: '<circle cx="10" cy="16" r="6"/><circle cx="23" cy="16" r="6"/><path d="M10 10v12M4 16h12M23 10v12M17 16h12"/>',
  handlebar: '<path d="M6 22l8-12h12"/><path d="M20 8l4 4-4 4M10 22h6"/>',
  tank: '<rect x="7" y="10" width="18" height="12" rx="5"/><path d="M11 10V7h8v3"/>',
  spark: '<rect x="12" y="6" width="8" height="14" rx="2"/><path d="M14 20v4h4v-4M16 6V3"/>',
  dart: '<path d="M5 27L25 7"/><path d="M25 7l-2 6-4-4zM5 27l2-6 4 4z"/><path d="M11 15l6 6"/>',
  key: '<circle cx="10" cy="10" r="5"/><path d="M13 13l11 11M20 20l-3 3M23 23l-3 3"/>',
  rope: '<ellipse cx="16" cy="10" rx="9" ry="4"/><ellipse cx="16" cy="16" rx="9" ry="4"/><ellipse cx="16" cy="22" rx="9" ry="4"/>',
  extra_tractor: '<rect x="7" y="10" width="17" height="16" rx="2"/><path d="M10 10V7h4v3M17 10V7h4v3M11 16h9M11 20h9"/>',
  extra_garage: '<circle cx="10" cy="10" r="5"/><path d="M13 13l11 11M20 20l-3 3M23 23l-3 3"/>',
  quest_fuel: '<rect x="7" y="10" width="17" height="16" rx="2"/><path d="M10 10V7h4v3M17 10V7h4v3M11 16h9M11 20h9"/>',
  quest_winch: '<path d="M8 24l10-14h8"/><circle cx="22" cy="10" r="4"/><path d="M8 24h6"/>',
  quest_bikekey: '<circle cx="10" cy="10" r="5"/><path d="M13 13l11 11M20 20l-3 3M23 23l-3 3"/>',
}

icons.quest_battery='<rect x="4" y="9" width="24" height="16" rx="2"/><path d="M8 9V6h4v3M20 9V6h4v3M8 17h6M11 14v6M19 17h5"/>'
icons.quest_pass=icons.quest_train=icons.extra_service=icons.key
icons.extra_rope=icons.rope
icons.darts=icons.dart
icons.marked=icons.key
icons.vodka='<path d="M13 3h6v7l4 4v15H9V14l4-4zM10 19h12"/>'
icons.note='<rect x="7" y="4" width="18" height="24" rx="2"/><path d="M11 10h10M11 15h10M11 20h6"/>'
icons.coin='<circle cx="16" cy="16" r="13"/><circle cx="16" cy="16" r="9"/><path d="M12 20v-8l8 8v-8"/>'
icons.equipment='<rect x="4" y="10" width="24" height="16" rx="3"/><path d="M11 10V6h10v4M4 16h24M14 15h4v4h-4z"/>'

function iconFor(id: string) {
  const key = id.startsWith('part') ? ['frame', 'engine', 'wheels', 'handlebar', 'tank', 'spark'][Number(id.slice(4))] : id
  const body = icons[key] ?? '<rect x="6" y="6" width="20" height="20" rx="3"/><path d="M10 16h12"/>'
  return '<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>'
}

export function createHotbar(root: HTMLElement, onSelect: (index: number) => void) {
  root.innerHTML = '<div class="hotbar-parts" aria-label="Задачи ночи"></div><div class="hotbar" role="list"></div>'
  const partsRow = root.querySelector<HTMLElement>('.hotbar-parts')!
  const bar = root.querySelector<HTMLElement>('.hotbar')!
  let last = ''

  bar.addEventListener('click', event => {
    const cell = (event.target as HTMLElement).closest<HTMLElement>('[data-slot]')
    if (cell) onSelect(Number(cell.dataset.slot))
  })

  function update(quick: QuickItem[], selected: number, parts: PartState[]) {
    const key = JSON.stringify([quick, selected, parts])
    if (key === last) return
    last = key
    bar.innerHTML = quick.map((item, index) => {
      if(index>=3&&item)return '<button data-slot="'+index+'" class="hotbar-cell auto-item" aria-pressed="' + (index===selected) + '" aria-label="'+item.name+'"><span class="hotbar-icon">'+iconFor(item.id)+'</span><span class="hotbar-name">'+item.name+'</span></button>'
      const classes = 'hotbar-cell' + (selected === index ? ' is-selected' : '') + (item ? '' : ' is-empty')
      return '<button class="' + classes + '" data-slot="' + index + '" role="listitem" aria-label="Слот ' + (index + 1) +
        (item ? ', ' + item.name : ', пусто') + '"><span class="hotbar-key">' + (index + 1) + '</span>' +
        '<span class="hotbar-icon">' + (item ? iconFor(item.id) : '?') + '</span>' +
        (item && item.count > 1 ? '<b class="hotbar-count">' + item.count + '</b>' : '') +
        '<span class="hotbar-name">' + (item ? item.name : '') + '</span></button>'
    }).join('')
    partsRow.innerHTML = parts.map(part => part.state==='missing'?'<span class="part-chip is-missing">?</span>':
      '<span class="part-chip is-' + part.state + '" title="' + part.name + '"><i></i>' + part.name + '</span>').join('')
  }

  return { update }
}
