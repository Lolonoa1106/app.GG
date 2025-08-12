import { useHead } from '#imports'

export default defineNuxtPlugin((nuxtApp) => {
  if (import.meta.env.VITE_APP_NODE_ENV !== 'production') return
  window.dataLayer = window.dataLayer || []

  const tagList = [
    import.meta.env.VITE_APP_GTAG_ID,
    import.meta.env.VITE_APP_0G_FOUNDATION_GTAG_ID
  ]

  const getHeadScript = (gtag: string) => {
    const result = document.createElement('script')
    result.async = true
    result.src = `https://www.googletagmanager.com/gtag/js?id=${gtag}`
    return result
  }

  const getRunScript = (gtag: string) => {
    const result = document.createElement('script')
    result.textContent = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){window.dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${gtag}');
    `
    return result
  }

  const getIframeScript = (gtag: string) => {
    const result = document.createElement('noscript')
    const iframe = document.createElement('iframe')
    iframe.src = `https://www.googletagmanager.com/ns.html?id=${gtag}`
    iframe.height = '0'
    iframe.width = '0'
    iframe.style.display = 'none'
    iframe.style.visibility = 'hidden'
    result.appendChild(iframe)
    return result
  }

  tagList.forEach((gtagId: string) => {
    document.head.appendChild(getHeadScript(gtagId))
    document.head.appendChild(getRunScript(gtagId))
    // document.body.appendChild(getIframeScript(gtagId))
  })
})