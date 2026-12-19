// One fixed two-byte record per full installer transfer. Never count clicks.
let latestRequest = 0
async function showDownloads() {
  const request = ++latestRequest
  const badge = document.getElementById('download-count')
  badge.hidden = true
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 8000)
  try {
    const response = await fetch('/filo/download-count', {method: 'HEAD', cache: 'no-store', signal: controller.signal})
    if (request !== latestRequest) return
    const size = response.headers.get('content-length')
    if (response.status !== 200 || response.headers.get('content-type') !== 'application/octet-stream' ||
        !/^\d+$/.test(size) || !Number.isSafeInteger(Number(size)) || Number(size) % 2) return
    const total = Number(size) / 2
    badge.textContent = String(total)
    badge.setAttribute('aria-label', total + (document.documentElement.lang === 'es' ? ' descargas de Filo' : ' Filo downloads'))
    badge.hidden = false
  } catch {
    // Keep the download link usable if the counter is offline.
  } finally {
    clearTimeout(timeout)
  }
}
showDownloads()
document.querySelectorAll('a[download][href$=".zip"]').forEach(link => {
  link.addEventListener('click', () => setTimeout(showDownloads, 5000))
})
