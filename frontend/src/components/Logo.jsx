// Fixora logo. The PNG is a 1:1 square with the wordmark in a thin band across
// the middle, so we crop to that band (4:1 box, object-fit: cover). `height` is
// the visible height of the wordmark box.
const LOGO_SRC = (import.meta.env.BASE_URL || '/') + 'fixora-logo.png'

export default function Logo({ size = 36, height, className = '' }) {
  const h = height ?? size
  return (
    <img
      src={LOGO_SRC}
      alt="Fixora"
      width={h * 4}
      height={h}
      style={{ height: h, width: h * 4, objectFit: 'cover', objectPosition: 'center 47%' }}
      className={`select-none ${className}`}
      draggable="false"
    />
  )
}
