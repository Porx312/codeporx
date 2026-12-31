import LegalPage, { legalMetadata } from '@/components/LegalPage'
export const metadata = legalMetadata(1, false)
export default function Page() {
  return <LegalPage index={1} en={false} />
}
