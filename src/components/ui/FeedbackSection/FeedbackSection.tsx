'use client'

import { useState } from 'react'
import { BsInbox } from 'react-icons/bs'

import { DemoCard } from '@/components/layout/DemoCard/DemoCard'
import { DemoStack, InfoNote, PreviewRow } from '@/components/layout/DemoCard/DemoCard.styles'
import { MaskedSection } from '@/components/ui/MaskedSection/MaskedSection'
import { MaskedAlert } from '../MaskedAlert/MaskedAlert'
import { MaskedButton } from '../MaskedButton/MaskedButton'
import { MaskedEmptyState } from '../MaskedEmptyState/MaskedEmptyState'
import { MaskedProgress } from '../MaskedProgress/MaskedProgress'
import { MaskedAnimation } from '@/styles/MaskedAnimations/MaskedAnimation'

/* ---------- code shown ---------- */

const alertTonesCode = `<MaskedAlert tone="info"    title="Heads up">New version available.</MaskedAlert>
<MaskedAlert tone="success" title="Done">Components installed.</MaskedAlert>
<MaskedAlert tone="warning" title="Careful">Deprecated prop detected.</MaskedAlert>
<MaskedAlert tone="error"   title="Failed">Could not write files.</MaskedAlert>`

const alertVariantsCode = `<MaskedAlert variant="soft"    tone="info" title="Soft">Default appearance.</MaskedAlert>
<MaskedAlert variant="outline" tone="info" title="Outline">Bordered, transparent bg.</MaskedAlert>
<MaskedAlert variant="solid"   tone="info" title="Solid">Filled with the tone color.</MaskedAlert>

// extras: dismissible + action slot
<MaskedAlert tone="warning" title="Unsaved changes" dismissible action={<button>Undo</button>}>
  You have edits that were not saved.
</MaskedAlert>`

const progressCode = `// determinate
<MaskedProgress value={progress} label="Installing components" showValue />

// indeterminate — omit value
<MaskedProgress indeterminate label="Fetching registry" />

// circular variant
<MaskedProgress variant="circle" value={progress} showValue />`

const emptyStateCode = `<MaskedEmptyState
  variant="search"          // default | compact | error | search
  icon={<BsInbox />}
  title="No components found"
  description="Try a different search term or browse the full catalog."
  action={<MaskedButton variant="outline" size="sm">Clear search</MaskedButton>}
/>`

/* ---------- component ---------- */

export default function FeedbackSection() {
  const [progress, setProgress] = useState(40)

  return (
    <MaskedSection
      id="feedback"
      contained={false}
      title={
        <MaskedAnimation inline variant="revealGlideRight" trigger="always" delay={0.1}>
          <span>Feedback</span>
        </MaskedAnimation>
      }
      description={
        <MaskedAnimation inline variant="revealGlideRight" trigger="always" delay={0.2}>
          <span>Alerts, progress indicators and empty states — how the app talks back.</span>
        </MaskedAnimation>
      }
    >
      <DemoStack>
        <MaskedAnimation variant="revealGlideRight" trigger="scroll" delay={0.3}>
          <InfoNote>
            Skeletons and toasts live in the <strong>Overlays</strong> tab — they are portaled/overlay primitives.
          </InfoNote>
        </MaskedAnimation>

        {/* ---------- Alert tones ---------- */}

        <DemoCard
          title="Alert tones"
          description="Four semantic tones — info, success, warning, error — each with its own icon and color."
          code={alertTonesCode}
        >
          <DemoStack>
            <MaskedAlert tone="info" title="Heads up">New version available.</MaskedAlert>
            <MaskedAlert tone="success" title="Done">Components installed.</MaskedAlert>
            <MaskedAlert tone="warning" title="Careful">Deprecated prop detected.</MaskedAlert>
            <MaskedAlert tone="error" title="Failed">Could not write files.</MaskedAlert>
          </DemoStack>
        </DemoCard>

        {/* ---------- Alert variants ---------- */}

        <DemoCard
          title="Alert variants & extras"
          description="soft, outline and solid appearances — plus dismissible and an action slot."
          code={alertVariantsCode}
        >
          <DemoStack>
            <MaskedAlert variant="soft" tone="info" title="Soft">Default appearance.</MaskedAlert>
            <MaskedAlert variant="outline" tone="info" title="Outline">Bordered, transparent background.</MaskedAlert>
            <MaskedAlert variant="solid" tone="info" title="Solid">Filled with the tone color.</MaskedAlert>
            <MaskedAlert
              tone="warning"
              title="Unsaved changes"
              dismissible
              action={<MaskedButton variant="ghost" size="sm">Undo</MaskedButton>}
            >
              You have edits that were not saved.
            </MaskedAlert>
          </DemoStack>
        </DemoCard>

        {/* ---------- Progress ---------- */}

        <DemoCard
          title="Progress"
          description="Linear and circular, determinate or indeterminate — with label and percentage."
          code={progressCode}
        >
          <DemoStack>
            <MaskedProgress value={progress} label="Installing components" showValue />
            <MaskedProgress indeterminate label="Fetching registry" />
            <PreviewRow>
              <MaskedProgress variant="circle" value={progress} showValue />
              <MaskedButton variant="outline" size="sm" onClick={() => setProgress((p) => Math.max(0, p - 10))}>
                -10%
              </MaskedButton>
              <MaskedButton variant="outline" size="sm" onClick={() => setProgress((p) => Math.min(100, p + 10))}>
                +10%
              </MaskedButton>
            </PreviewRow>
          </DemoStack>
        </DemoCard>

        {/* ---------- Empty state ---------- */}

        <DemoCard
          title="Empty state"
          description="Icon, title, description and an action slot — variants for default, compact, error and search."
          code={emptyStateCode}
        >
          <MaskedEmptyState
            variant="search"
            icon={<BsInbox size={32} />}
            title="No components found"
            description="Try a different search term or browse the full catalog."
            action={<MaskedButton variant="outline" size="sm">Clear search</MaskedButton>}
          />
        </DemoCard>
      </DemoStack>
    </MaskedSection>
  )
}
