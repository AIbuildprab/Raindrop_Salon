import BookBar from '@/components/sections/BookBar'
import Footer from '@/components/sections/Footer'
import Nav from '@/components/sections/Nav'
import SiteAnimations from '@/components/sections/SiteAnimations'

type SiteShellProps = {
  children: React.ReactNode
}

export default function SiteShell({ children }: SiteShellProps) {
  return (
    <>
      <SiteAnimations />
      <Nav />
      {children}
      <Footer />
      <BookBar />
    </>
  )
}
