import { redirect } from 'next/navigation'
import { REGISTRY } from '@/components/layout/data/registry'

export function generateStaticParams() {
  return REGISTRY.map((item) => ({ id: item.id }))
}

export default async function LegacyComponentPage({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  redirect(`/docs/components/${id}`)
}
