import LegalPage, { legalMetadata } from '@/components/LegalPage'
export const metadata = legalMetadata(0, false)
export default function Page() {
  return <LegalPage index={0} en={false} />
}
