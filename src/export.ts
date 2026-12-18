export async function downloadBoard(board: HTMLElement, title: string, filename: string) {
  const rows = Array.from(board.querySelectorAll('.row'), row => {
    const grade = row.querySelector<HTMLElement>('.grade')!
    return {
      label: grade.innerText,
      color: getComputedStyle(grade).backgroundColor,
      cards: Array.from(row.querySelectorAll('button'), card => ({
        name: card.textContent,
        icon: card.querySelector('img')!,
      })),
    }
  })
  await Promise.all([
    document.fonts.ready,
    ...rows.flatMap(row => row.cards.map(card => card.icon.decode())),
  ])

  const canvas = document.createElement('canvas')
  canvas.width = 1800
  const ctx = canvas.getContext('2d')!
  const margin = 30
  const gradeWidth = 130
  const gap = 12
  const cardHeight = 74
  const start = margin + gradeWidth + gap
  const right = canvas.width - margin - gap
  const font = '760 28px Inter, sans-serif'
  ctx.font = font
  let top = 110
  const layout = rows.map(row => {
    let x = start
    let y = 0
    const cards = row.cards.map(card => {
      const width = Math.min(right - start, Math.ceil(ctx.measureText(card.name).width) + 96)
      if (x + width > right) {
        x = start
        y += cardHeight + gap
      }
      const position = { ...card, x, y, width }
      x += width + gap
      return position
    })
    const height = y + cardHeight + 36
    const result = { ...row, cards, top, height }
    top += height + 5
    return result
  })

  canvas.height = top - 5 + margin
  ctx.fillStyle = 'black'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.textBaseline = 'middle'
  ctx.fillStyle = 'white'
  ctx.font = '875 54px Inter, sans-serif'
  ctx.fillText(title, margin, 58, canvas.width - 2 * margin)
  for (const row of layout) {
    ctx.fillStyle = '#131313'
    ctx.fillRect(margin, row.top, canvas.width - 2 * margin, row.height)
    ctx.fillStyle = row.color
    ctx.fillRect(margin, row.top, gradeWidth, row.height)
    ctx.fillStyle = 'black'
    ctx.font = '875 60px Inter, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(row.label, margin + gradeWidth / 2, row.top + row.height / 2)
    ctx.textAlign = 'left'
    ctx.font = font
    for (const card of row.cards) {
      const y = row.top + card.y + 18
      ctx.fillStyle = 'black'
      ctx.beginPath()
      ctx.roundRect(card.x, y, card.width, cardHeight, 10)
      ctx.fill()
      ctx.drawImage(card.icon, card.x + 20, y + 17, 40, 40)
      ctx.fillStyle = 'white'
      ctx.fillText(card.name, card.x + 74, y + cardHeight / 2, card.width - 96)
    }
  }

  const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'))
  if (!blob) throw new Error('PNG encoding failed')
  const link = document.createElement('a')
  link.download = filename
  link.href = URL.createObjectURL(blob)
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 60000)
}
