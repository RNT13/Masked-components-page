// src/components/layout/data/componentUsage.ts

/**
 * Usage snippets for registry entries without an interactive preview.
 * Keep snippets minimal and real — they must compile against the
 * installed templates.
 */
export const COMPONENT_USAGE: Record<string, string> = {
  'masked-div': `import { MaskedDiv } from '@/components/ui/MaskedDiv/MaskedDiv'

<MaskedDiv variant="card" padding="lg" fullWidth>
  Card content
</MaskedDiv>`,

  'masked-stack': `import { MaskedStack } from '@/components/ui/MaskedStack/MaskedStack'

<MaskedStack direction="row" gap="md" wrap align="center">
  <ItemA />
  <ItemB />
</MaskedStack>`,

  'masked-grid': `import { MaskedGrid } from '@/components/ui/MaskedGrid/MaskedGrid'

<MaskedGrid cols={3} gap="md">
  <Card />
  <Card />
  <Card />
</MaskedGrid>`,

  'masked-section': `import { MaskedSection } from '@/components/ui/MaskedSection/MaskedSection'

<MaskedSection title="Features" paddingY="4xl">
  <SectionContent />
</MaskedSection>`,

  'masked-container': `import { MaskedContainer } from '@/components/ui/MaskedContainer/MaskedContainer'

<MaskedContainer size="lg">
  Centered, max-width content
</MaskedContainer>`,

  'masked-divider': `import { MaskedDivider } from '@/components/ui/MaskedDivider/MaskedDivider'

<MaskedDivider />
<MaskedDivider label="or" />`,

  'masked-themes': `import { ThemeEngineProvider } from '@/styles/ThemeEngine/ThemeEngineProvider'

<ThemeEngineProvider defaultTheme="dark">
  <App />
</ThemeEngineProvider>`,

  'masked-animations': `import { MaskedAnimation } from '@/styles/MaskedAnimations/MaskedAnimation'

<MaskedAnimation variant="revealFadeInUp" trigger="scroll" once>
  <Card />
</MaskedAnimation>`,

  'masked-config': `import { MaskedConfigProvider } from '@/components/ui/MaskedConfigProvider'

<MaskedConfigProvider config={{ linkComponent: NextLink, locale: 'en' }}>
  <App />
</MaskedConfigProvider>`,

  'masked-toaster': `import { toast } from '@/components/ui/MaskedToaster'

toast.success('Saved!')
toast.error('Something went wrong')`,

  'masked-hooks': `import { useMediaQuery, useLocalStorage } from '@/hooks'

const isMobile = useMediaQuery('(max-width: 768px)')`,

  'masked-utils': `import { formatCurrency, getInitials } from '@/utils/masked-utils'

formatCurrency(1234.5, 'USD') // "$1,234.50"
getInitials('Ada Lovelace')   // "AL"`
}
