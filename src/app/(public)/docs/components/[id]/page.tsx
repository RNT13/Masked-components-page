import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getRegistryItem, REGISTRY } from '@/components/layout/data/registry'
import { ComponentDoc } from './ComponentDoc'

export function generateStaticParams() {
  return REGISTRY.map((item) => ({ id: item.id }))
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const item = getRegistryItem(id)
  if (!item) return {}
  return {
    title: `${item.label} — Masked Components`,
    description: item.description
  }
}

export default async function ComponentDocPage({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const item = getRegistryItem(id)
  if (!item) notFound()

  return <ComponentDoc item={item} />
}
