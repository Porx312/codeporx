import LegalPage, { legalMetadata } from '@/components/LegalPage'
export const metadata = legalMetadata(3, false)
export default function Page() {
  return <LegalPage index={3} en={false} />
}
