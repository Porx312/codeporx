import SiteHeader from '@/components/freelance/SiteHeader'

export default function BlogShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#f3efe6] text-[#161513]">
      <SiteHeader />
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">{children}</div>
    </div>
  )
}
