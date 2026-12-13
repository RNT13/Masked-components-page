'use client'

import { CodeBlock } from '@/components/layout/CodeBlock/CodeBlock'
import { DocArticle, DocHeader, DocSection, DocCallout, DocPrevNext } from '@/components/layout/Doc/Doc'
import { DocList } from '@/components/layout/Doc/Doc.styles'

export default function CommandPaletteGuidePage() {
  return (
    <DocArticle>
      <DocHeader
        title="Command Palette"
        description="masked-command-palette — ⌘K search dialog with grouped items, keywords, shortcuts display and fuzzy matching via commandScore."
      />

      <DocSection title="Install">
        <CodeBlock title="bash" code={`npx masked-components masked-command-palette`} />
      </DocSection>

      <DocSection title="Usage">
        <CodeBlock
          title="tsx"
          code={`const items: CommandItem[] = [
  { id: 'new', label: 'New file', group: 'Actions', shortcut: 'N', onSelect: createFile },
  { id: 'theme', label: 'Toggle theme', keywords: ['dark', 'light'], onSelect: toggleTheme },
  { id: 'docs', label: 'Go to docs', group: 'Navigate', onSelect: () => router.push('/docs') }
]

// Uncontrolled — opens with ⌘K / Ctrl+K out of the box
<MaskedCommandPalette items={items} />`}
        />
      </DocSection>

      <DocSection title="Controlled">
        <CodeBlock
          title="tsx"
          code={`const [open, setOpen] = useState(false)

<MaskedCommandPalette
  items={items}
  open={open}
  onOpenChange={setOpen}
  onSelect={(item) => track(item.id)}
/>`}
        />
      </DocSection>

      <DocSection title="Items">
        <DocList>
          <li><code>group</code> clusters items under a heading; ungrouped items float on top.</li>
          <li><code>keywords</code> add search terms (synonyms, acronyms) — matching uses <code>commandScore</code> from masked-utils.</li>
          <li><code>shortcut</code> is display-only — wire real shortcuts yourself.</li>
          <li><code>description</code> and <code>icon</code> render only in the <code>default</code> variant.</li>
        </DocList>
        <DocCallout>
          <code>hotkey=&quot;k&quot;</code> is the default — pass <code>hotkey={false}</code> to disable the
          global listener (e.g. when embedding the palette inside another dialog).
        </DocCallout>
      </DocSection>

      <DocPrevNext
        prev={{ label: 'Dashboard', href: '/docs/dashboard' }}
        next={{ label: 'Changelog', href: '/docs/changelog' }}
      />
    </DocArticle>
  )
}
