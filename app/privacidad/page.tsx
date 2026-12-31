import LegalPage, { legalMetadata } from '@/components/LegalPage'
export const metadata = legalMetadata(2, false)
export default function Page() {
  return <LegalPage index={2} en={false} />
}
