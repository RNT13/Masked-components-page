import { notFound } from 'next/navigation'
import { getRegistryItem, REGISTRY } from '@/components/layout/data/registry'
import { ComponentDetail } from './ComponentDetail'

export function generateStaticParams() {
  return REGISTRY.map((item) => ({ id: item.id }))
}

export default function ComponentPage({ params }: { params: { id: string } }) {
  const item = getRegistryItem(params.id)
  if (!item) notFound()

  return <ComponentDetail item={item} />
}
