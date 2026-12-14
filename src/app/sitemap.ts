import type { MetadataRoute } from 'next'
import { REGISTRY } from '@/components/layout/data/registry'
import { DOCS_FLAT } from '@/components/layout/data/docsNav'

const BASE_URL = 'https://masked-components.dev' // ajuste para o domínio real

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ['', '/docs', '/components', '/playground'].map(path => ({
    url: `${BASE_URL}${path}`,
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1 : 0.8
  }))

  const docRoutes = DOCS_FLAT.map(item => ({
    url: `${BASE_URL}${item.href}`,
    changeFrequency: 'weekly' as const,
    priority: 0.7
  }))

  const componentRoutes = REGISTRY.map(item => ({
    url: `${BASE_URL}/docs/components/${item.id}`,
    changeFrequency: 'weekly' as const,
    priority: 0.6
  }))

  return [...staticRoutes, ...docRoutes, ...componentRoutes]
}
