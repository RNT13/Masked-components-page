'use client'

import { CodeBlock } from '@/components/layout/CodeBlock/CodeBlock'
import { FORM_DEMO_CODE, FormDemo } from '@/components/layout/demos/FormDemo'
import { DocArticle, DocHeader, DocSection, DocPrevNext } from '@/components/layout/Doc/Doc'
import { DocParagraph, DocList } from '@/components/layout/Doc/Doc.styles'
import { DocDemo } from '@/components/layout/DocDemo/DocDemo'

export default function FormGuidePage() {
  return (
    <DocArticle>
      <DocHeader
        title="Form"
        description="masked-form — native FormData forms with per-field validators, async submit and injected errors. No form library required."
      />

      <DocSection title="Install">
        <CodeBlock title="bash" code={`npx masked-components masked-form`} />
      </DocSection>

      <DocSection title="See it in action">
        <DocDemo>
          <FormDemo />
        </DocDemo>
        <CodeBlock title="FormDemo.tsx" code={FORM_DEMO_CODE} />
      </DocSection>

      <DocSection title="How it works">
        <DocParagraph>
          <code>MaskedForm</code> reads values straight from <code>FormData</code> — controls stay
          uncontrolled. <code>MaskedField</code> wraps a single control and injects{' '}
          <code>name</code>, <code>error</code> and <code>touched</code> via <code>cloneElement</code>.
        </DocParagraph>
        <DocList>
          <li>Native validation (required, type=&quot;email&quot;) runs first.</li>
          <li><code>validators</code> run next — sync on change, async only on submit.</li>
          <li>External <code>errors</code> (API) take precedence over validation errors.</li>
          <li><code>submitting</code> / <code>validating</code> states are exposed via context.</li>
        </DocList>
      </DocSection>

      <DocSection title="Usage">
        <CodeBlock
          title="tsx"
          code={`import { MaskedForm, MaskedField } from '@/components/ui/MaskedForm/MaskedForm'
import { MaskedInput } from '@/components/ui/MaskedInput/MaskedInput'
import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'

<MaskedForm
  validators={{
    email: (v) => (String(v).includes('@') ? null : 'Invalid e-mail'),
    password: (v) => (String(v).length >= 8 ? null : 'Min. 8 characters')
  }}
  onSubmit={async (values) => {
    await api.register(values)
  }}
>
  <MaskedField name="email">
    <MaskedInput label="E-mail" type="email" required />
  </MaskedField>
  <MaskedField name="password">
    <MaskedInput variant="password" label="Password" required />
  </MaskedField>
  <MaskedButton type="submit">Create account</MaskedButton>
</MaskedForm>`}
        />
      </DocSection>

      <DocSection title="Async validators">
        <DocParagraph>
          Validators returning a Promise run <strong>only on submit</strong> — change revalidation
          ignores them so you never fire a request per keystroke. While they run,{' '}
          <code>validating</code> is true in the form context.
        </DocParagraph>
        <CodeBlock
          title="tsx"
          code={`validators={{
  username: async (v) =>
    (await api.isAvailable(String(v))) ? null : 'Username taken'
}}`}
        />
      </DocSection>

      <DocSection title="Server errors">
        <CodeBlock
          title="tsx"
          code={`const [errors, setErrors] = useState<FormErrors>({})

<MaskedForm
  errors={errors}
  onSubmit={async (values) => {
    const res = await api.register(values)
    if (!res.ok) setErrors(res.fieldErrors) // merged, external wins
  }}
>`}
        />
      </DocSection>

      <DocSection title="Formik alternative">
        <DocParagraph>
          If your project already uses Formik, install <code>masked-input-formik</code> instead —
          it ships Formik-bound inputs. <code>masked-form</code> is the dependency-free path.
        </DocParagraph>
      </DocSection>

      <DocPrevNext
        prev={{ label: 'Input', href: '/docs/input' }}
        next={{ label: 'Table', href: '/docs/table' }}
      />
    </DocArticle>
  )
}
