import Eno, { enoMetadata } from '@/components/freelance/Eno'
export const metadata = enoMetadata(false)
export default function Page() {
  return <Eno en={false} />
}
