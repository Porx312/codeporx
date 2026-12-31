import LegalPage, { legalMetadata } from '@/components/LegalPage'
export const metadata = legalMetadata(1, true)
export default function Page() {
  return <LegalPage index={1} en={true} />
}
