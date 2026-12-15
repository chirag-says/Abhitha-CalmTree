import Image from 'next/image'
import Link from 'next/link'

// The original's Logo component is 3.1579:1 and fits the 340×80 mark inside it, so the image runs slightly wider
// than the box its parent reserves (107.4 in a 106 slot in the nav, 151.6 in 150 in the footer).
const LOGO_ASPECT = 3.1578947368421053

/** The white MindCare mark, linked home. */
export function Logo({
  width,
  height,
  className,
  onClick,
}: {
  width: number
  height: number
  className?: string
  onClick?: () => void
}) {
  const imageWidth = height * LOGO_ASPECT
  return (
    <Link href="/" className={className} onClick={onClick} aria-label="MindCare home" style={{ display: 'block', width, height }}>
      <Image
        src="/images/logo.svg"
        alt=""
        width={Math.round(imageWidth)}
        height={height}
        priority
        style={{ objectFit: 'contain', width: imageWidth, height, maxWidth: 'none' }}
      />
    </Link>
  )
}
