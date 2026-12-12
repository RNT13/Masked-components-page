'use client'

import type { ComponentType } from 'react'
import { toast } from '@/components/ui/MaskedToaster'
import { MaskedBadge } from '@/components/ui/MaskedBadge/MaskedBadge'
import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'
import { MaskedInput } from '@/components/ui/MaskedInput/MaskedInput'
import { MaskedSkeleton } from '@/components/ui/MaskedSkeleton/MaskedSkeleton'
import { MaskedStack } from '@/components/ui/MaskedStack/MaskedStack'

const ButtonsPreview: ComponentType = () => (
  <MaskedStack direction="row" gap="md" wrap align="center">
    <MaskedButton variant="default" onClick={() => toast.success('Saved')}>Default</MaskedButton>
    <MaskedButton variant="outline">Outline</MaskedButton>
    <MaskedButton variant="ghost">Ghost</MaskedButton>
    <MaskedButton variant="gradient">Gradient</MaskedButton>
  </MaskedStack>
)

const BadgePreview: ComponentType = () => (
  <MaskedStack direction="row" gap="md" wrap align="center">
    <MaskedBadge variant="solid">Solid</MaskedBadge>
    <MaskedBadge variant="soft">Soft</MaskedBadge>
    <MaskedBadge variant="outline">Outline</MaskedBadge>
    <MaskedBadge variant="dot">Dot</MaskedBadge>
  </MaskedStack>
)

const SkeletonPreview: ComponentType = () => (
  <MaskedStack gap="sm" fullWidth>
    <MaskedSkeleton circle width={48} height={48} />
    <MaskedSkeleton height={14} width="70%" />
    <MaskedSkeleton height={14} width="45%" />
  </MaskedStack>
)

const InputPreview: ComponentType = () => (
  <MaskedStack gap="md" style={{ maxWidth: 320 }}>
    <MaskedInput variant="textarea" label="Name" placeholder="Ada Lovelace" />
    <MaskedInput variant="password" label="Password" />
  </MaskedStack>
)

const ToasterPreview: ComponentType = () => (
  <MaskedStack direction="row" gap="md" wrap>
    <MaskedButton variant="outline" onClick={() => toast.success('Success toast')}>Success</MaskedButton>
    <MaskedButton variant="outline" onClick={() => toast.error('Error toast')}>Error</MaskedButton>
    <MaskedButton variant="outline" onClick={() => toast.info('Info toast')}>Info</MaskedButton>
  </MaskedStack>
)

export const COMPONENT_PREVIEWS: Record<string, ComponentType> = {
  'masked-buttons': ButtonsPreview,
  'masked-badge': BadgePreview,
  'masked-skeleton': SkeletonPreview,
  'masked-input': InputPreview,
  'masked-toaster': ToasterPreview
}
