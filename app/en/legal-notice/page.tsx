import LegalPage, { legalMetadata } from '@/components/LegalPage'
export const metadata = legalMetadata(0, true)
export default function Page() {
  return <LegalPage index={0} en={true} />
}
