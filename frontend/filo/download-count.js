// One fixed two-byte record per full installer transfer. Never count clicks.
async function showDownloads() {
  const badge = document.getElementById('download-count')
  try {
    const response = await fetch('/filo/download-count', {method: 'HEAD', cache: 'no-store'})
    const size = response.headers.get('content-length')
    if (response.status !== 200 || response.headers.get('content-type') !== 'application/octet-stream' ||
        !/^\d+$/.test(size) || !Number.isSafeInteger(Number(size)) || Number(size) % 2) return
    const total = Number(size) / 2
    badge.textContent = String(total)
    badge.setAttribute('aria-label', total + ' Filo downloads')
    badge.hidden = false
  } catch {
    // Keep the download link usable if the counter is offline.
  }
}
showDownloads()
document.querySelectorAll('a[download][href$=".zip"]').forEach(link => {
  link.addEventListener('click', () => setTimeout(showDownloads, 5000))
})
