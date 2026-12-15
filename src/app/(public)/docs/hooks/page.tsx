'use client'

import { CodeBlock } from '@/components/layout/CodeBlock/CodeBlock'
import { DocArticle, DocCallout, DocHeader, DocPrevNext, DocSection } from '@/components/layout/Doc/Doc'
import { DocList, DocParagraph } from '@/components/layout/Doc/Doc.styles'

export default function DocsHooks() {
  return (
    <DocArticle>
      <DocHeader
        title="Hooks"
        description="17 SSR-safe hooks shipped by masked-hooks — state, DOM, timers and platform preferences."
      />
      <DocSection title="Install">
        <CodeBlock title="bash" code={`npx masked-components masked-hooks`} />
      </DocSection>

      <DocSection title="State">
        <DocList>
          <li><code>useToggle</code> — boolean state with <code>toggle</code>, <code>on</code>, <code>off</code></li>
          <li><code>useDisclosure</code> — open/close state for modals, drawers and popups</li>
          <li><code>useControllable</code> — controlled-or-uncontrolled state, the same pattern the components use internally</li>
          <li><code>usePrevious</code> — previous value of a prop or state</li>
          <li><code>useLocalStorage</code> — persisted state, SSR-safe</li>
          <li><code>useDebounce</code> — debounced value for search inputs</li>
          <li><code>usePagination</code> — page math for paginated lists</li>
        </DocList>
        <CodeBlock title="tsx" code={`const debounced = useDebounce(query, 300)`} />
      </DocSection>

      <DocSection title="DOM & observers">
        <DocList>
          <li><code>useIntersectionObserver</code> — primitive observer; <code>useInView</code> wraps it</li>
          <li><code>useResizeObserver</code> — element size changes</li>
          <li><code>useMediaQuery</code> — reactive media query matching</li>
          <li><code>useScrollToTop</code> — scroll position + scroll-to-top helper</li>
          <li><code>useClipboard</code> — copy to clipboard with copied state</li>
        </DocList>
      </DocSection>

      <DocSection title="Timers & preferences">
        <DocList>
          <li><code>useInterval</code> — declarative <code>setInterval</code></li>
          <li><code>useTimeout</code> — declarative <code>setTimeout</code></li>
          <li><code>usePrefersReducedMotion</code> — respects the user&apos;s motion preference</li>
          <li><code>usePrefersColorScheme</code> — reactive light/dark detection</li>
        </DocList>
      </DocSection>

      <DocSection title="Next.js">
        <DocParagraph>
          <code>masked-hooks-next</code> ships <code>useSafeReturn</code> — navigate back to the originating route
          with <code>returnTo</code> sanitization (no open-redirects) and a safe fallback path.
        </DocParagraph>
        <CodeBlock title="tsx" code={`const { goBackSafe } = useSafeReturn({ fallbackPath: '/' })`} />
      </DocSection>

      <DocCallout>
        <code>useInView</code> also ships with <code>masked-animations</code>, and <code>useSmartSearch</code> ships
        exclusively with <code>masked-input</code> — installing <code>masked-hooks</code> alone does not provide them.
      </DocCallout>

      <DocPrevNext
        prev={{ label: 'Choosing components', href: '/docs/choosing' }}
        next={{ label: 'Utilities', href: '/docs/utilities' }}
      />
    </DocArticle>
  )
}
