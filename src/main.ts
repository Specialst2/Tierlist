import Sortable from 'sortablejs'
import './style.css'
import { downloadBoard } from './export'
import { topic } from './topic'

const grades = ['S', 'A', 'B', 'C', 'D', 'F']
const storageKey = `tierlist:${topic.id}`
const main = document.querySelector('main')!
const title = document.createElement('h1')
document.title = title.textContent = topic.title

const board = document.createElement('div')
board.className = 'board'
const lanes: HTMLElement[] = grades.map(grade => {
  const row = document.createElement('div')
  row.className = 'row'
  const label = document.createElement('div')
  label.className = 'grade'
  label.textContent = grade
  const lane = document.createElement('div')
  lane.className = 'lane'
  row.append(label, lane)
  board.append(row)
  return lane
})

const unranked = document.createElement('h2')
unranked.textContent = 'Unranked'
const pool = document.createElement('div')
pool.className = 'lane pool'
lanes.push(pool)
const header = document.createElement('header')
const download = document.createElement('button')
download.className = 'download'
download.textContent = 'Download PNG'
download.title = 'Save ranked characters as an image'
download.addEventListener('click', async () => {
  download.disabled = true
  try {
    await downloadBoard(board, topic.title, `${topic.id}-tier-list.png`)
  } catch {
    alert('Could not create the image. Check that the icons have loaded and try again.')
  } finally {
    download.disabled = false
  }
})
header.append(title, download)
main.append(header, board, unranked, pool)

function restore() {
  const cards = new Map<string, HTMLButtonElement>()
  for (const { id, name, icon } of topic.items) {
    const card = document.createElement('button')
    card.className = 'card'
    card.dataset.id = id
    card.setAttribute('aria-keyshortcuts', 'ArrowUp ArrowDown ArrowLeft ArrowRight')
    const img = document.createElement('img')
    img.src = icon
    img.alt = ''
    img.draggable = false
    card.append(img, name)
    cards.set(id, card)
    pool.append(card)
  }

  let saved: unknown
  try {
    saved = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
  } catch {
    return
  }
  if (!Array.isArray(saved) || saved.length !== lanes.length || !saved.every(Array.isArray)) return
  for (const [index, ids] of saved.entries()) {
    for (const id of ids) {
      const card = cards.get(id)
      if (!card) continue
      lanes[index].append(card)
      cards.delete(id)
    }
  }
}

function save() {
  const order = lanes.map(lane => Array.from(lane.querySelectorAll('button'), card => card.dataset.id!))
  try {
    localStorage.setItem(storageKey, JSON.stringify(order))
  } catch {
    // The board stays usable when the browser blocks storage.
  }
}

restore()
for (const lane of lanes) {
  new Sortable(lane, {
    group: 'tiers',
    ghostClass: 'ghost',
    animation: 140,
    delayOnTouchOnly: true,
    delay: 150,
    onEnd: save,
  })
}

main.addEventListener('keydown', event => {
  const card = event.target
  if (!(card instanceof HTMLButtonElement) || !card.matches('.card') || event.altKey || event.ctrlKey || event.metaKey) return
  const lane = card.parentElement!
  const index = lanes.indexOf(lane)
  switch (event.key) {
    case 'ArrowUp':
      lanes[index - 1]?.append(card)
      break
    case 'ArrowDown':
      lanes[index + 1]?.append(card)
      break
    case 'ArrowLeft':
      card.previousElementSibling?.before(card)
      break
    case 'ArrowRight':
      card.nextElementSibling?.after(card)
      break
    default:
      return
  }
  event.preventDefault()
  card.focus()
  save()
})
