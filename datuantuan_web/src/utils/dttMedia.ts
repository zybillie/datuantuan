import type { DttGoodsItem, DttGroupActivity } from '@/api/dtt/coreData'

function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.replace(/\s+/g, ' ').trim())}`
}

// 丹东99红颜草莓插画（无纯文字色块）
const STRAWBERRY_IMG = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fff5f5"/>
      <stop offset="100%" stop-color="#ffe4e6"/>
    </linearGradient>
    <radialGradient id="berry1" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#ff5a6e"/>
      <stop offset="65%" stop-color="#e11d48"/>
      <stop offset="100%" stop-color="#9f1239"/>
    </radialGradient>
    <radialGradient id="berry2" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#ff6b7d"/>
      <stop offset="65%" stop-color="#dc2626"/>
      <stop offset="100%" stop-color="#991b1b"/>
    </radialGradient>
  </defs>
  <rect width="240" height="240" rx="16" fill="url(#bg)"/>
  <ellipse cx="120" cy="196" rx="82" ry="18" fill="#fecdd3" opacity="0.7"/>
  <!-- 左侧草莓 -->
  <g transform="translate(52,84) rotate(-14)">
    <path d="M40 16 C64 16 74 40 66 72 C58 100 46 112 40 112 C34 112 22 100 14 72 C6 40 16 16 40 16 Z" fill="url(#berry2)"/>
    <ellipse cx="28" cy="42" rx="7" ry="14" fill="#fff" opacity="0.22" transform="rotate(-12 28 42)"/>
    <g fill="#fde68a" opacity="0.9">
      <ellipse cx="26" cy="54" rx="2" ry="3.2"/><ellipse cx="42" cy="48" rx="2" ry="3.2"/>
      <ellipse cx="55" cy="58" rx="2" ry="3.2"/><ellipse cx="32" cy="72" rx="2" ry="3.2"/>
      <ellipse cx="48" cy="74" rx="2" ry="3.2"/><ellipse cx="39" cy="92" rx="2" ry="3"/>
    </g>
    <path d="M40 18 C32 8 18 10 14 20 C24 20 32 22 40 24 C48 22 56 20 66 20 C62 10 48 8 40 18 Z" fill="#16a34a"/>
    <path d="M40 20 C35 6 45 6 40 20" stroke="#15803d" stroke-width="5" stroke-linecap="round"/>
  </g>
  <!-- 右侧主草莓 -->
  <g transform="translate(106,68) rotate(10)">
    <path d="M44 16 C72 16 84 44 74 82 C65 114 52 126 44 126 C36 126 23 114 14 82 C4 44 16 16 44 16 Z" fill="url(#berry1)"/>
    <ellipse cx="30" cy="46" rx="8" ry="16" fill="#fff" opacity="0.25" transform="rotate(-14 30 46)"/>
    <g fill="#fef08a" opacity="0.92">
      <ellipse cx="28" cy="60" rx="2.2" ry="3.5"/><ellipse cx="45" cy="52" rx="2.2" ry="3.5"/>
      <ellipse cx="60" cy="64" rx="2.2" ry="3.5"/><ellipse cx="35" cy="82" rx="2.2" ry="3.5"/>
      <ellipse cx="54" cy="84" rx="2.2" ry="3.5"/><ellipse cx="44" cy="104" rx="2.1" ry="3.2"/>
    </g>
    <path d="M44 18 C34 6 18 8 12 20 C24 20 34 24 44 26 C54 24 64 20 76 20 C70 8 54 6 44 18 Z" fill="#16a34a"/>
    <path d="M44 4 L44 20" stroke="#15803d" stroke-width="5" stroke-linecap="round"/>
  </g>
  <!-- 绿叶点缀 -->
  <path d="M42 178 C64 156 92 160 98 182 C76 190 54 190 42 178 Z" fill="#22c55e" opacity="0.85"/>
  <path d="M198 176 C178 158 154 164 150 184 C170 190 188 188 198 176 Z" fill="#16a34a" opacity="0.8"/>
</svg>`)

// 四川眉山爱媛38号果冻橙插画
const ORANGE_IMG = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
  <defs>
    <linearGradient id="obg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fffbeb"/>
      <stop offset="100%" stop-color="#ffedd5"/>
    </linearGradient>
    <radialGradient id="ora" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#fbbf24"/>
      <stop offset="60%" stop-color="#f97316"/>
      <stop offset="100%" stop-color="#c2410c"/>
    </radialGradient>
  </defs>
  <rect width="240" height="240" rx="16" fill="url(#obg)"/>
  <ellipse cx="122" cy="196" rx="82" ry="16" fill="#fed7aa" opacity="0.8"/>
  <!-- 完整果冻橙 -->
  <circle cx="96" cy="126" r="56" fill="url(#ora)"/>
  <ellipse cx="76" cy="102" rx="14" ry="22" fill="#fff" opacity="0.22" transform="rotate(-24 76 102)"/>
  <!-- 绿叶 -->
  <path d="M96 70 C106 44 136 42 146 60 C130 74 110 76 96 70 Z" fill="#16a34a"/>
  <path d="M96 70 C86 50 66 52 60 66 C74 74 86 74 96 70 Z" fill="#22c55e"/>
  <path d="M96 70 L96 56" stroke="#15803d" stroke-width="4" stroke-linecap="round"/>
  <!-- 切开的半个果冻橙 -->
  <g transform="translate(152,148)">
    <circle cx="0" cy="0" r="46" fill="#f97316"/>
    <circle cx="0" cy="0" r="40" fill="#fef3c7"/>
    <circle cx="0" cy="0" r="35" fill="#fb923c"/>
    <g stroke="#fef3c7" stroke-width="3">
      <line x1="0" y1="-35" x2="0" y2="35"/>
      <line x1="-35" y1="0" x2="35" y2="0"/>
      <line x1="-25" y1="-25" x2="25" y2="25"/>
      <line x1="-25" y1="25" x2="25" y2="-25"/>
    </g>
    <circle cx="0" cy="0" r="6" fill="#fef3c7"/>
  </g>
</svg>`)

// 五常稻花香新米插画
const RICE_IMG = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
  <defs>
    <linearGradient id="rbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fefce8"/>
      <stop offset="100%" stop-color="#fef3c7"/>
    </linearGradient>
    <linearGradient id="bag" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f5e6c8"/>
      <stop offset="100%" stop-color="#d6b482"/>
    </linearGradient>
  </defs>
  <rect width="240" height="240" rx="16" fill="url(#rbg)"/>
  <ellipse cx="120" cy="198" rx="84" ry="15" fill="#fde68a" opacity="0.75"/>
  <!-- 牛皮纸米袋 -->
  <rect x="46" y="54" width="96" height="132" rx="12" fill="url(#bag)" stroke="#b48a52" stroke-width="2"/>
  <path d="M54 54 L134 54 L126 38 L62 38 Z" fill="#c79e65"/>
  <rect x="60" y="84" width="68" height="62" rx="8" fill="#fffbeb" opacity="0.9"/>
  <circle cx="94" cy="115" r="20" fill="#16a34a" opacity="0.16"/>
  <!-- 稻穗 -->
  <path d="M94 134 C94 114 102 98 112 88" stroke="#ca8a04" stroke-width="3" fill="none" stroke-linecap="round"/>
  <g fill="#eab308">
    <ellipse cx="96" cy="114" rx="4" ry="7" transform="rotate(-30 96 114)"/>
    <ellipse cx="102" cy="104" rx="4" ry="7" transform="rotate(-20 102 104)"/>
    <ellipse cx="108" cy="94" rx="4" ry="7" transform="rotate(-10 108 94)"/>
    <ellipse cx="88" cy="108" rx="4" ry="7" transform="rotate(25 88 108)"/>
    <ellipse cx="94" cy="98" rx="4" ry="7" transform="rotate(25 94 98)"/>
  </g>
  <!-- 白米饭碗 -->
  <g transform="translate(152,152)">
    <path d="M-40 -4 C-34 -34 34 -34 40 -4 Z" fill="#ffffff" stroke="#e5e7eb" stroke-width="2"/>
    <path d="M-44 -4 L44 -4 C40 26 24 38 0 38 C-24 38 -40 26 -44 -4 Z" fill="#3b82f6"/>
    <path d="M-38 8 C-22 14 22 14 38 8" stroke="#93c5fd" stroke-width="3" fill="none"/>
    <rect x="-18" y="36" width="36" height="8" rx="3" fill="#2563eb"/>
  </g>
</svg>`)

// 维达抽纸整箱插画
const TISSUE_IMG = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
  <defs>
    <linearGradient id="tbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#eff6ff"/>
      <stop offset="100%" stop-color="#dbeafe"/>
    </linearGradient>
    <linearGradient id="tbox" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#3b82f6"/>
      <stop offset="100%" stop-color="#1d4ed8"/>
    </linearGradient>
  </defs>
  <rect width="240" height="240" rx="16" fill="url(#tbg)"/>
  <ellipse cx="120" cy="196" rx="84" ry="14" fill="#bfdbfe" opacity="0.8"/>
  <!-- 抽出的柔韧纸巾 -->
  <path d="M96 104 C92 70 112 52 134 58 C154 64 156 84 146 104 Z" fill="#ffffff" stroke="#dbeafe" stroke-width="2"/>
  <path d="M84 108 C76 80 94 64 114 74 C126 80 124 96 118 108 Z" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
  <!-- 抽纸盒主体 -->
  <rect x="44" y="104" width="152" height="82" rx="14" fill="url(#tbox)"/>
  <rect x="54" y="114" width="132" height="16" rx="8" fill="#1e40af" opacity="0.45"/>
  <path d="M44 154 C84 136 156 172 196 150 L196 172 C196 180 190 186 182 186 L58 186 C50 186 44 180 44 172 Z" fill="#60a5fa" opacity="0.5"/>
  <circle cx="82" cy="154" r="14" fill="#fff" opacity="0.22"/>
  <circle cx="158" cy="146" r="10" fill="#fff" opacity="0.18"/>
</svg>`)

// 农家初生草鸡蛋插画
const EGGS_IMG = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
  <defs>
    <linearGradient id="ebg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fff7ed"/>
      <stop offset="100%" stop-color="#ffedd5"/>
    </linearGradient>
    <radialGradient id="egg" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#fef3c7"/>
      <stop offset="70%" stop-color="#e7b885"/>
      <stop offset="100%" stop-color="#c08457"/>
    </radialGradient>
  </defs>
  <rect width="240" height="240" rx="16" fill="url(#ebg)"/>
  <ellipse cx="120" cy="194" rx="84" ry="15" fill="#fed7aa" opacity="0.75"/>
  <ellipse cx="86" cy="112" rx="28" ry="38" fill="url(#egg)" transform="rotate(-14 86 112)"/>
  <ellipse cx="154" cy="112" rx="28" ry="38" fill="url(#egg)" transform="rotate(14 154 112)"/>
  <ellipse cx="120" cy="102" rx="30" ry="42" fill="url(#egg)"/>
  <!-- 编织篮 -->
  <path d="M44 132 L196 132 L180 184 C178 190 172 194 166 194 L74 194 C68 194 62 190 60 184 Z" fill="#d97706"/>
  <rect x="38" y="124" width="164" height="16" rx="8" fill="#b45309"/>
  <g stroke="#fde68a" stroke-width="2" opacity="0.5">
    <line x1="56" y1="154" x2="184" y2="154"/>
    <line x1="62" y1="172" x2="178" y2="172"/>
  </g>
</svg>`)

// 社区快递代取 / 通用团购插画
const PARCEL_IMG = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
  <defs>
    <linearGradient id="pbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f0fdf4"/>
      <stop offset="100%" stop-color="#dcfce7"/>
    </linearGradient>
  </defs>
  <rect width="240" height="240" rx="16" fill="url(#pbg)"/>
  <ellipse cx="120" cy="196" rx="80" ry="14" fill="#bbf7d0"/>
  <!-- 快递柜 -->
  <rect x="44" y="48" width="90" height="140" rx="8" fill="#3b82f6"/>
  <g fill="#dbeafe">
    <rect x="52" y="58" width="34" height="24" rx="3"/><rect x="92" y="58" width="34" height="24" rx="3"/>
    <rect x="52" y="88" width="34" height="28" rx="3"/><rect x="92" y="88" width="34" height="28" rx="3"/>
    <rect x="52" y="122" width="34" height="28" rx="3"/><rect x="92" y="122" width="34" height="28" rx="3"/>
    <rect x="52" y="156" width="74" height="22" rx="3"/>
  </g>
  <!-- 快递箱 -->
  <g transform="translate(124,112)">
    <rect x="0" y="16" width="72" height="60" rx="8" fill="#f59e0b"/>
    <path d="M0 24 L36 6 L72 24 L36 40 Z" fill="#fbbf24"/>
    <rect x="28" y="14" width="16" height="62" fill="#fef3c7" opacity="0.65"/>
  </g>
</svg>`)

const GOODS_IMAGE_MAP: Record<string, string> = {
  '1045386767900': STRAWBERRY_IMG,
  '1045387444993': ORANGE_IMG,
  '1045387456836': RICE_IMG,
  '1045387290071': TISSUE_IMG,
  '1045386732524': EGGS_IMG,
  '1045667183823': PARCEL_IMG
}

export function getGoodsImage(goods: Pick<DttGoodsItem, 'goodsId' | 'title' | 'category' | 'image'>): string {
  if (goods.image && !goods.image.startsWith('text:')) return goods.image
  if (GOODS_IMAGE_MAP[goods.goodsId]) return GOODS_IMAGE_MAP[goods.goodsId]
  const t = `${goods.title} ${goods.category}`
  if (/草莓|红颜/.test(t)) return STRAWBERRY_IMG
  if (/橙|果冻橙|鲜果|水果/.test(t)) return ORANGE_IMG
  if (/米|粮油|稻花香/.test(t)) return RICE_IMG
  if (/纸|日用|家居/.test(t)) return TISSUE_IMG
  if (/蛋|肉|禽|奶/.test(t)) return EGGS_IMG
  return PARCEL_IMG
}

export function getGroupCover(group: Pick<DttGroupActivity, 'id' | 'title' | 'category' | 'goodsIds'>): string {
  for (const gid of group.goodsIds || []) {
    if (GOODS_IMAGE_MAP[gid]) return GOODS_IMAGE_MAP[gid]
  }
  const t = `${group.title} ${group.category}`
  if (/草莓|红颜|鲜果|水果|生鲜/.test(t)) return STRAWBERRY_IMG
  if (/橙|果冻橙/.test(t)) return ORANGE_IMG
  if (/米|粮油|囤货/.test(t)) return RICE_IMG
  if (/纸|日用|家居/.test(t)) return TISSUE_IMG
  if (/蛋|肉|禽/.test(t)) return EGGS_IMG
  return PARCEL_IMG
}

// 确定性 25x25 二维码矩阵 SVG（含三个定位角标 + 校正图形 + 中心小程序徽标）
function hashSeed(str: string): number {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

export function generateQrSvgDataUrl(seed: string): string {
  const size = 180
  const cx = size / 2
  const cy = size / 2
  let state = hashSeed(seed || 'datuantuan')
  const nextRand = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return (state >>> 16) / 65536
  }
  const finders = [
    { x: cx - 44, y: cy - 42 },
    { x: cx + 44, y: cy - 42 },
    { x: cx - 44, y: cy + 42 }
  ]
  const inFinderOrBadge = (x: number, y: number) => {
    for (const f of finders) {
      if (Math.hypot(x - f.x, y - f.y) < 19) return true
    }
    if (Math.hypot(x - (cx + 42), y - (cy + 44)) < 19) return true
    return false
  }
  let patterns = ''
  const radii = [34, 41, 48, 55, 62, 69, 76]
  for (const r of radii) {
    const count = Math.round((2 * Math.PI * r) / 6.2)
    for (let i = 0; i < count; i++) {
      const a1 = (i / count) * Math.PI * 2
      const x = cx + r * Math.cos(a1)
      const y = cy + r * Math.sin(a1)
      if (inFinderOrBadge(x, y)) continue
      const rv = nextRand()
      if (rv < 0.44) {
        patterns += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="2.1"/>'
      } else if (rv < 0.66) {
        const a2 = ((i + 0.65) / count) * Math.PI * 2
        const x2 = cx + r * Math.cos(a2)
        const y2 = cy + r * Math.sin(a2)
        if (!inFinderOrBadge(x2, y2)) {
          patterns += '<line x1="' + x.toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#111827" stroke-width="3.6" stroke-linecap="round"/>'
        }
      }
    }
  }
  const finderSvg = finders
    .map((f) => '<circle cx="' + f.x + '" cy="' + f.y + '" r="14" fill="#ffffff"/><circle cx="' + f.x + '" cy="' + f.y + '" r="11" fill="none" stroke="#111827" stroke-width="3.6"/><circle cx="' + f.x + '" cy="' + f.y + '" r="4.8" fill="#111827"/>')
    .join('')
  const bx = cx + 42
  const by = cy + 44
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + size + ' ' + size + '" width="' + size + '" height="' + size + '">' +
    '<rect width="' + size + '" height="' + size + '" rx="10" fill="#ffffff"/>' +
    '<g fill="#111827">' + patterns + '</g>' + finderSvg +
    '<circle cx="' + cx + '" cy="' + cy + '" r="28" fill="#ffffff"/>' +
    '<circle cx="' + cx + '" cy="' + cy + '" r="24" fill="#07c160"/>' +
    '<path d="M' + (cx - 9) + ' ' + (cy - 2) + ' C' + (cx - 9) + ' ' + (cy - 10) + ' ' + cx + ' ' + (cy - 11) + ' ' + cx + ' ' + (cy - 3) + ' C' + cx + ' ' + (cy - 11) + ' ' + (cx + 9) + ' ' + (cy - 10) + ' ' + (cx + 9) + ' ' + (cy - 2) + ' C' + (cx + 9) + ' ' + (cy + 6) + ' ' + cx + ' ' + (cy + 12) + ' ' + cx + ' ' + (cy + 12) + ' C' + cx + ' ' + (cy + 12) + ' ' + (cx - 9) + ' ' + (cy + 6) + ' ' + (cx - 9) + ' ' + (cy - 2) + ' Z" fill="#fef08a"/>' +
    '<circle cx="' + bx + '" cy="' + by + '" r="15" fill="#ffffff"/>' +
    '<circle cx="' + bx + '" cy="' + by + '" r="12.5" fill="#07c160"/>' +
    '<path d="M' + (bx - 4.2) + ' ' + (by + 2.5) + ' C' + (bx - 4.2) + ' ' + (by + 5.5) + ' ' + (bx + 1.5) + ' ' + (by + 5.5) + ' ' + (bx + 1.5) + ' ' + (by + 2.2) + ' C' + (bx + 1.5) + ' ' + (by - 0.5) + ' ' + (bx - 1.5) + ' ' + (by - 0.5) + ' ' + (bx - 1.5) + ' ' + (by - 2.6) + ' C' + (bx - 1.5) + ' ' + (by - 5.5) + ' ' + (bx + 4.2) + ' ' + (by - 5.5) + ' ' + (bx + 4.2) + ' ' + (by - 2.4) + '" fill="none" stroke="#ffffff" stroke-width="2.3" stroke-linecap="round"/>' +
    '</svg>'
  return svgToDataUrl(svg)
}
