import Eno, { enoMetadata } from '@/components/freelance/Eno'
export const metadata = enoMetadata(true)
export default function Page() {
  return <Eno en={true} />
}
