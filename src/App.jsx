import { useEffect, useRef } from 'react'

const BODY_HTML = `<div class="app">
<header class="topbar">
  <div class="top-l"><div><div class="tt" id="pgT">Tổng Quan Hiệu Suất Vận Hành</div><div class="tc" id="pgC">Dashboard → Realtime Overview</div></div></div>
  <div class="top-r">
    <div class="lv">LIVE</div>
    <div class="ck" id="clk"></div>
    <div class="theme-sw" id="themeSw">
      <button class="theme-opt" id="btnDark" onclick="setTheme('dark')"><span class="t-ico">🌙</span> Tối</button>
      <button class="theme-opt on" id="btnLight" onclick="setTheme('light')"><span class="t-ico">☀️</span> Sáng</button>
    </div>
  </div>
</header>
<aside class="sidebar">
  <div class="s-logo">C</div><div class="s-dv"></div>
  <div class="nvs" id="navArea"></div>
</aside>
<div class="cnt" id="cntArea"></div>
</div>
<div class="detail-overlay" id="detailOverlay">
  <div class="detail-bg" onclick="closeDetail()"></div>
  <div class="detail-panel">
    <div class="dp-head"><div><div class="dp-title" id="dpTitle"></div><div class="dp-sub" id="dpSub"></div></div><div id="dpChip"></div><button class="dp-close" onclick="closeDetail()">✕</button></div>
    <div class="dp-tabs" id="dpTabs"></div>
    <div class="dp-body" id="dpBody"></div>
  </div>
</div>`

export default function App() {
  const initialized = useRef(false)

  useEffect(() => {
    if (initialized.current) return
    initialized.current = true

    // Load dashboard JS
    const script = document.createElement('script')
    script.src = '/dashboard.js'
    script.type = 'text/javascript'
    document.body.appendChild(script)
  }, [])

  return (
    <div dangerouslySetInnerHTML={{ __html: BODY_HTML }} />
  )
}
