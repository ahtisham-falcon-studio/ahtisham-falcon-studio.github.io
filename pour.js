(() => {
  const initial = [['blue','blue','pink'],['pink','pink','yellow'],['yellow','yellow','blue'],[]]
  const symbols = {blue:'●',pink:'◆',yellow:'▲'}
  const copy = rows => rows.map(row => [...row])
  let rows = copy(initial), source = -1
  const history = []
  const get = id => document.getElementById(id)
  const board = document.querySelector('.board')
  const solved = () => rows.every(r => !r.length || (r.length === 3 && r.every(x => x === r[0])))
  const buttons = rows.map((_,i) => {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'bottle'
    btn.onclick = () => tap(i)
    board.append(btn)
    return btn
  })
  function render(note = 'Tap a bottle to start.') {
    rows.forEach((row,i) => {
      const btn = buttons[i]
      const glass = document.createElement('span')
      glass.className = 'glass'
      glass.setAttribute('aria-hidden','true')
      for (const color of row) {
        const layer = document.createElement('span')
        layer.className = 'fill ' + color
        layer.textContent = symbols[color]
        glass.append(layer)
      }
      btn.replaceChildren(glass)
      btn.setAttribute('aria-pressed', String(i === source))
      btn.setAttribute('aria-label','Bottle ' + (i+1) + ', ' + (row.length ? 'bottom to top, ' + row.join(', ') : 'empty'))
    })
    get('hint').textContent = solved() ? 'Solved! All three colors are sorted.' : note
    get('undo').disabled = !history.length
  }
  function tap(i) {
    if (solved()) return
    const dest = rows[i]
    if (source === i) {source = -1; return render()}
    if (source < 0) {
      if (!dest.length) return render('Choose a bottle with water in it.')
      source = i
      return render('Now choose where to pour.')
    }
    const from = rows[source]
    const color = from[from.length-1]
    if (dest.length === 3) return render('That bottle is full. Try another.')
    if (dest.length && dest[dest.length-1] !== color) return render('Choose an empty bottle or a matching color.')
    history.push(copy(rows))
    while (dest.length < 3 && from[from.length-1] === color) dest.push(from.pop())
    source = -1
    render('Pick the next bottle.')
  }
  get('undo').onclick = () => {
    if (history.length) rows = history.pop()
    source = -1
    render('Move undone.')
  }
  get('reset').onclick = () => {
    history.length = 0
    rows = copy(initial)
    source = -1
    render()
  }
  render()
  get('demo').hidden = false
})()
