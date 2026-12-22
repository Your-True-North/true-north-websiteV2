import type { Metadata } from 'next'
import { PROMISE } from '../../lib/anger-decoder/config'

export const metadata: Metadata = {
  title: 'The Anger Decoder | Know Your North',
  description: PROMISE,
  openGraph: {
    title: PROMISE,
  },
}

export default function AngerDecoderLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
