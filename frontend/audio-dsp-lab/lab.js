const params = new URLSearchParams(location.search)
const en = document.documentElement.lang === 'en'
if (!en && params.get('lang') === 'en') {
  params.delete('lang')
  const target = new URL('en.html', location.href)
  target.search = params
  target.hash = location.hash
  location.replace(target)
}
const find = selector => document.querySelector(selector)
const input = find('input')
const run = find('#run')
const step = find('#step')
const samples = [1,3,6,8,7,5,3,1,-1,-3,-6,-8,-7,-5,-3,-1]
const rows = [[en ? 'Scalar' : 'Escalar',1], ['SSE2',4], ['AVX2',8]].map(([name,width]) => {
  const row = document.createElement('div')
  row.innerHTML = '<div class="bar"><b></b><small></small></div><div class="cells" role="img"></div>'
  row.querySelector('b').textContent = name + ' × ' + width
  const wave = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  wave.setAttribute('viewBox','0 0 160 32')
  wave.setAttribute('preserveAspectRatio','none')
  wave.setAttribute('aria-hidden','true')
  wave.innerHTML = '<path stroke="#504d44" d="M0 16H160"/><polyline stroke="#aba291" stroke-dasharray="4 3"/><polyline stroke="#a0e8d1" stroke-width="2"/>'
  row.firstChild.insertAdjacentElement('afterend',wave)
  const cells = samples.map(() => row.lastChild.appendChild(document.createElement('span')))
  find('#lanes').append(row)
  return {width,cells,wave,group:row.lastChild,count:row.querySelector('small')}
})

if (params.has('offset')) input.value = params.get('offset')
const savedTick = Number(params.get('tick'))
let tick = Number.isInteger(savedTick) && savedTick >= 0 && savedTick <= samples.length ? savedTick : 0
function updateLanguageLinks() {
  document.querySelectorAll('header nav a').forEach(link => {
    const url = new URL(link.href)
    url.search = new URLSearchParams({offset: input.value, tick})
    url.hash = location.hash
    link.href = url.href
  })
}
window.addEventListener('hashchange', updateLanguageLinks)
let timer
// Rewriting all 48 samples at every step can drown out live announcements.
function setText(node, value) {
  if (node.textContent !== value) node.textContent = value
}
function draw() {
  updateLanguageLinks()
  const offset = Number(input.value)
  setText(find('output'), offset > 0 ? '+' + offset : String(offset))
  for (const {width,cells,wave,group,count} of rows) {
    const end = Math.min(samples.length, tick * width)
    const points = stop => samples.map((v,i) => [5+10*i,16-v-(i<stop?offset:0)].join(',')).join(' ')
    wave.children[1].setAttribute('points',points(0))
    wave.children[2].setAttribute('points',points(end))
    setText(count, end / width + ' / ' + samples.length / width + (en ? ' groups' : ' grupos'))
    const values = samples.map((v,i) => v + (i < end ? offset : 0))
    const label = (en ? 'Samples: ' : 'Muestras: ') + values.join(', ')
    if (group.getAttribute('aria-label') !== label) group.setAttribute('aria-label', label)
    cells.forEach((cell,i) => {
      const done = i < end
      setText(cell, String(values[i]))
      cell.className = done ? (i >= end-width ? 'hot' : 'done') : ''
    })
  }
  step.disabled = tick === samples.length
  setText(run, timer ? (en ? 'Pause' : 'Pausar') :
    step.disabled ? (en ? 'Replay' : 'Repetir') : (en ? 'Run' : 'Iniciar'))
  const status = find('[role=status]')
  status.setAttribute('aria-live', timer ? 'off' : 'polite')
  setText(status, step.disabled
    ? (en ? '16 / 16 · Identical results' : '16 / 16 · Resultados idénticos')
    : (en ? 'Step ' : 'Paso ') + tick + (en ? ' of ' : ' de ') + samples.length)
}
function pause() {
  clearInterval(timer)
  timer = null
}
function advance() {
  tick++
  if (tick === samples.length) pause()
  draw()
}
run.onclick = () => {
  if (timer) pause()
  else {
    if (step.disabled) tick = 0
    timer = setInterval(advance, 560)
    advance()
    return
  }
  draw()
}
step.onclick = () => { pause(); advance() }
input.oninput = find('#reset').onclick = () => { pause(); tick = 0; draw() }
draw()
