'use client'

import { DocArticle, DocCallout, DocHeader, DocPrevNext, DocSection, DocSub } from '@/components/layout/Doc/Doc'
import { DocParagraph } from '@/components/layout/Doc/Doc.styles'
import { MaskedAnimation } from '@/styles/MaskedAnimations'

export default function DocsChoosing() {
  return (
    <DocArticle>
      <MaskedAnimation variant='revealFadeInLeft' trigger='scroll'>
        <DocHeader
          title="Choosing the right component"
          description="Some Masked components overlap in purpose. This guide explains when to use each one."
        />
      </MaskedAnimation>

      <MaskedAnimation variant='revealFadeInLeft' trigger='scroll' delay={0.1}>
        <DocSection title="Select vs Combobox vs SelectInput">
          <DocSub title="MaskedSelect">
            <DocParagraph>
              A standalone select with a styled trigger and dropdown list. Use it for typical form
              fields with a fixed set of options — it supports controlled (<code>value</code>) and
              uncontrolled (<code>defaultValue</code>) modes, sizes, icons per option and token
              overrides (<code>--mc-select-*</code>).
            </DocParagraph>
          </DocSub>
          <DocSub title="MaskedCombobox">
            <DocParagraph>
              A select with a searchable/filterable list. Use it when the option set is large enough
              that scrolling is impractical — the user types to filter. Supports <code>keywords</code>{' '}
              per option and <code>clearable</code>.
            </DocParagraph>
          </DocSub>
          <DocSub title="MaskedInput variant=&quot;select&quot; (SelectInput)">
            <DocParagraph>
              The select behavior inside the MaskedInput family — same field chrome (label, helperText,
              error/touched) as the other input variants. Use it inside forms built with MaskedInput so
              all fields share the same API and validation surface; it is also the variant wired by{' '}
              <code>FormikSelectInput</code> in <code>masked-input-formik</code>.
            </DocParagraph>
          </DocSub>
          <DocCallout>
            Rule of thumb: standalone pickers → <code>MaskedSelect</code>; long lists →{' '}
            <code>MaskedCombobox</code>; inside a MaskedInput/Formik form → <code>SelectInput</code>.
          </DocCallout>
        </DocSection>
      </MaskedAnimation>

      <MaskedAnimation variant='revealFadeInLeft' trigger='scroll' delay={0.2}>
        <DocSection title="Modal vs Popup vs Drawer">
          <DocSub title="MaskedModal">
            <DocParagraph>
              The full WAI-ARIA dialog: focus trap, scroll lock, Escape/overlay dismissal and sizes{' '}
              <code>sm | md | lg | full</code>. Use it for focused tasks that demand attention —
              confirmations, forms, detail views.
            </DocParagraph>
          </DocSub>
          <DocSub title="MaskedPopup">
            <DocParagraph>
              A lighter centered dialog (<code>isOpen</code>/<code>onClose</code>, overlay, portal,
              scroll lock — same control API as the drawer). Use it for simple content that does not
              need the full modal semantics — quick previews, lightweight alerts.
            </DocParagraph>
          </DocSub>
          <DocSub title="MaskedDrawer">
            <DocParagraph>
              A panel that slides from an edge (<code>side: left | right | top | bottom</code>) with
              responsive <code>width</code>/<code>height</code>. Use it for navigation menus, filters,
              carts and secondary panels — anything anchored to a screen edge.
            </DocParagraph>
          </DocSub>
          <DocCallout>
            Rule of thumb: demanding task → <code>MaskedModal</code>; lightweight centered content →{' '}
            <code>MaskedPopup</code>; edge-anchored panel → <code>MaskedDrawer</code>.
          </DocCallout>
        </DocSection>
      </MaskedAnimation>

      <MaskedAnimation variant='revealFadeInLeft' trigger='scroll' delay={0.3}>
        <DocPrevNext
          prev={{ label: 'Presets', href: '/docs/presets' }}
          next={{ label: 'Hooks', href: '/docs/hooks' }}
        />
      </MaskedAnimation>
    </DocArticle>
  )
}
