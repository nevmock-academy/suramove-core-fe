import { MARKER_HEX } from "@/lib/constants"
import { cctvLabel, isOnline, markerColorOf, statusOf } from "@/lib/cctv"

const CAMERA_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16.75 12h3.632a1 1 0 0 1 .894 1.447l-2.034 4.069a1 1 0 0 1-1.708.134l-2.124-2.97"/><path d="M17.106 9.053a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3z"/><path d="M2 19h3.76a2 2 0 0 0 1.8-1.1L9 15"/><path d="M2 21v-4"/><path d="M7 9h.01"/></svg>'

export function markerHtml(color) {
  return `<div class="cctv-marker-inner" style="--marker-color:${MARKER_HEX[color]}">${CAMERA_ICON}</div>`
}

export function hoverCardHtml(cctv) {
  const online = isOnline(cctv)
  const color = MARKER_HEX[markerColorOf(cctv)]
  const condition = online ? statusOf(cctv).label : "Tidak ada data"

  return `
    <div class="cctv-hover">
      <p class="cctv-hover-eyebrow">Titik CCTV</p>
      <p class="cctv-hover-title">${escapeHtml(cctvLabel(cctv.code))}</p>
      <dl class="cctv-hover-meta">
        <dt>Kondisi</dt>
        <dd><span class="cctv-hover-dot" style="background:${color}"></span>${condition}</dd>
        <dt>Kamera</dt>
        <dd>${online ? "Online" : "Offline"}</dd>
        <dt>Pemilik</dt>
        <dd>${escapeHtml(cctv.owner)}</dd>
      </dl>
      <p class="cctv-hover-cta">Klik untuk detail</p>
    </div>`
}

function escapeHtml(text) {
  return String(text ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;")
}
