'use client'

import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'
import { MaskedField, MaskedForm } from '@/components/ui/MaskedForm/MaskedForm'
import { MaskedInput } from '@/components/ui/MaskedInput/MaskedInput'
import { MaskedStack } from '@/components/ui/MaskedStack/MaskedStack'
import { toast } from '@/components/ui/MaskedToaster'

export const FORM_DEMO_CODE = `import { MaskedForm, MaskedField } from '@/components/ui/MaskedForm/MaskedForm'
import { MaskedInput } from '@/components/ui/MaskedInput/MaskedInput'
import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'
import { MaskedStack } from '@/components/ui/MaskedStack/MaskedStack'
import { toast } from '@/components/ui/MaskedToaster'

<MaskedForm
  validators={{
    email: (value) =>
      typeof value === 'string' && value.includes('@')
        ? null
        : 'Enter a valid email address'
  }}
  onSubmit={async (values) => {
    toast.success(\`Welcome, \${String(values.name)}!\`)
  }}
>
  <MaskedStack gap="md" style={{ maxWidth: 360 }}>
    <MaskedField name="name">
      <MaskedInput variant="default" label="Name" placeholder="Ada Lovelace" required />
    </MaskedField>
    <MaskedField name="email">
      <MaskedInput variant="default" label="Email" placeholder="ada@example.com" required />
    </MaskedField>
    <MaskedButton type="submit" variant="gradient">
      Create account
    </MaskedButton>
  </MaskedStack>
</MaskedForm>`

export function FormDemo() {
  return (
    <MaskedForm
      validators={{
        email: (value) =>
          typeof value === 'string' && value.includes('@')
            ? null
            : 'Enter a valid email address'
      }}
      onSubmit={async (values) => {
        toast.success(`Welcome, ${String(values.name)}!`)
      }}
    >
      <MaskedStack gap="md" style={{ maxWidth: 360 }}>
        <MaskedField name="name">
          <MaskedInput variant="default" label="Name" placeholder="Ada Lovelace" required />
        </MaskedField>
        <MaskedField name="email">
          <MaskedInput variant="default" label="Email" placeholder="ada@example.com" required />
        </MaskedField>
        <MaskedButton type="submit" variant="gradient">
          Create account
        </MaskedButton>
      </MaskedStack>
    </MaskedForm>
  )
}
