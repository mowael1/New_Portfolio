const menuButton = document.querySelector('header button')
const navigation = document.getElementById('main-nav')
function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open))
  navigation.classList.toggle('open', open)
  menuButton.textContent = open ? '×' : '☰'
}
menuButton.addEventListener('click', () => {
  const open = !navigation.classList.contains('open')
  setMenu(open)
  if (open) navigation.querySelector('a').focus({preventScroll:true})
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    setMenu(false)
    menuButton.focus()
  }
})
document.addEventListener('click', event => {
  if (!menuButton.contains(event.target)) setMenu(false)
})
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) setMenu(false)
})
matchMedia('(max-width: 940px)').addEventListener('change', () => setMenu(false))

// Local file pages have opaque origins, so browsers may ignore download.
// Hosted pages always use the normal same-origin PDF links.
if (location.protocol === 'file:') {
  const script = document.createElement('script')
  script.src = new URL('cv-offline.js', document.currentScript.src)
  script.onload = () => {
    const bytes = Uint8Array.from(atob(window.offlineCV), ch => ch.charCodeAt(0))
    delete window.offlineCV
    const localPDF = URL.createObjectURL(new Blob([bytes], {type:'application/pdf'}))
    document.querySelectorAll('a[download="Mohamed_Wael_CV.pdf"]').forEach(link => {
      link.addEventListener('click', event => {
        event.preventDefault()
        const copy = document.createElement('a')
        copy.href = localPDF
        copy.download = link.download
        copy.click()
      })
    })
  }
  document.head.append(script)
}

document.querySelectorAll('.org-logo img').forEach(img => {
  function reveal() {
    if (img.naturalWidth) img.parentNode.classList.add('loaded')
  }
  img.addEventListener('load', reveal, {once:true})
  if (img.complete) reveal()
})
