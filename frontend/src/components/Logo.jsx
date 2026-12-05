// Fixora wordmark: a 320x80 WebP cut from the band across the middle of
// fixora-logo.png (that square file stays for social previews and schema).
// `height` is the rendered height; width is 4x.
const LOGO_SRC = (import.meta.env.BASE_URL || '/') + 'fixora-wordmark.webp'

export default function Logo({ size = 36, height, className = '' }) {
  const h = height ?? size
  return (
    <img
      src={LOGO_SRC}
      alt="Fixora"
      width={h * 4}
      height={h}
      style={{ height: h, width: h * 4 }}
      className={`select-none ${className}`}
      draggable="false"
    />
  )
}
