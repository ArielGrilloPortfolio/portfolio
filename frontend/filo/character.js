const preview = document.querySelector('.product')
const modes = preview.querySelectorAll('button')
const photo = preview.querySelector('img')
const link = preview.querySelector('a')
modes.forEach(button => button.addEventListener('click', () => {
  for (const other of modes) other.setAttribute('aria-pressed',String(other===button))
  link.href = photo.src = 'assets/filo-120-'+button.textContent.toLowerCase()+'.png'
  photo.alt = 'Filo 1.2.0 · '+button.textContent+' · 8×'
  preview.querySelector('figcaption').textContent = button.dataset.description
}))
