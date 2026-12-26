// Load each ad format once per page, independently of catalogue re-renders.
(() => {
  const formats = [
    ['12531480', 'https://al5sm.com/tag.min.js'],
    ['12531491', 'https://n6wxm.com/vignette.min.js'],
    ['12531494', 'https://nap5k.com/tag.min.js']
  ]
  for (const [zone, src] of formats) {
    if (document.querySelector('script[data-zone="' + zone + '"]')) continue
    const tag = document.createElement('script')
    tag.dataset.zone = zone
    tag.async = true
    tag.src = src
    document.body.appendChild(tag)
  }
})()
