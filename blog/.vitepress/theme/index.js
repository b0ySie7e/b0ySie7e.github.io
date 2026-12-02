import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import PagefindSearch from '../components/PagefindSearch.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('PagefindSearch', PagefindSearch)
  },
  setup() {
    if (typeof window === 'undefined') return

    // Mermaid pone width="100%" en el <svg>. CSS "width: auto" no basta para
    // volver al tamaño natural: con solo la relación de aspecto (viewBox) y
    // sin un width/height absoluto, un elemento reemplazado se estira igual
    // al ancho del contenedor. Por eso el tamaño real se fija aquí en px,
    // leyendo el viewBox, y el contenedor (.my-mermaid) hace scroll si no
    // entra en el ancho disponible.
    const sizeMermaidSvgs = () => {
      document.querySelectorAll('.my-mermaid svg:not([data-sized])').forEach((svg) => {
        const vb = svg.viewBox && svg.viewBox.baseVal
        if (vb && vb.width) {
          svg.style.width = vb.width + 'px'
          svg.style.height = 'auto'
        }
        svg.removeAttribute('height')
        svg.setAttribute('data-sized', '1')
      })
    }

    // Envuelve cada diagrama con botones de zoom (+/-/reset) flotantes. El
    // wrapper queda fuera de .my-mermaid para que el overflow:auto de este
    // no recorte los botones.
    const addZoomControls = () => {
      document.querySelectorAll('.my-mermaid:not([data-zoom-ready])').forEach((el) => {
        el.setAttribute('data-zoom-ready', '1')

        const wrap = document.createElement('div')
        wrap.className = 'mermaid-zoom-wrap'
        el.parentNode.insertBefore(wrap, el)
        wrap.appendChild(el)

        const controls = document.createElement('div')
        controls.className = 'mermaid-zoom-controls'
        controls.innerHTML = `
          <button type="button" class="mermaid-zoom-btn" data-action="in" title="Acercar">+</button>
          <button type="button" class="mermaid-zoom-btn" data-action="reset" title="Restablecer">⟳</button>
          <button type="button" class="mermaid-zoom-btn" data-action="out" title="Alejar">−</button>
        `
        wrap.appendChild(controls)

        let scale = 1
        const applyScale = () => {
          const svg = el.querySelector('svg')
          if (!svg) return
          svg.style.transform = `scale(${scale})`
          svg.style.transformOrigin = 'top left'
        }

        controls.addEventListener('click', (event) => {
          const btn = event.target.closest('.mermaid-zoom-btn')
          if (!btn) return
          const action = btn.getAttribute('data-action')
          if (action === 'in') scale = Math.min(scale + 0.2, 4)
          else if (action === 'out') scale = Math.max(scale - 0.2, 0.3)
          else scale = 1
          applyScale()
        })
      })
    }

    const refresh = () => {
      sizeMermaidSvgs()
      addZoomControls()
    }

    setTimeout(refresh, 500)
    setTimeout(refresh, 1500)

    const observer = new MutationObserver(refresh)

    window.addEventListener('load', () => {
      refresh()
      observer.observe(document.body, { childList: true, subtree: true })
    })
  },
}
