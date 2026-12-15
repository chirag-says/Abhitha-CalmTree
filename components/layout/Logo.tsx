import Image from 'next/image'
import Link from 'next/link'

/** The white MindCare mark, linked home. The original fits a 340×80 SVG inside a 3.125:1 box. */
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
  return (
    <Link href="/" className={className} onClick={onClick} aria-label="MindCare home" style={{ display: 'block', width, height }}>
      <Image src="/images/logo.svg" alt="" width={width} height={height} priority style={{ objectFit: 'contain', width, height }} />
    </Link>
  )
}
