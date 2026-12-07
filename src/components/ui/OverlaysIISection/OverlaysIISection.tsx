'use client'

import { useState } from 'react'
import { DemoCard } from '@/components/layout/DemoCard/DemoCard'
import { DemoStack, InfoNote, PreviewRow } from '@/components/layout/DemoCard/DemoCard.styles'
import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'
import { MaskedCommandPalette } from '@/components/ui/MaskedCommandPalette/MaskedCommandPalette'
import { MaskedDropdownMenu } from '@/components/ui/MaskedDropdownMenu/MaskedDropdownMenu'
import { MaskedModal } from '@/components/ui/MaskedModal/MaskedModal'
import { MaskedNotificationCenter } from '@/components/ui/MaskedNotificationCenter/MaskedNotificationCenter'
import { MaskedSection } from '@/components/ui/MaskedSection/MaskedSection'
import { MaskedUserMenu } from '@/components/ui/MaskedUserMenu/MaskedUserMenu'
import { toast } from '@/components/ui/MaskedToaster/toast'
import { MaskedAnimation } from '@/styles/MaskedAnimations/MaskedAnimation/index'

const modalCode = `const [open, setOpen] = useState(false)

<MaskedButton onClick={() => setOpen(true)}>Open dialog</MaskedButton>

<MaskedModal
  open={open}
  onClose={() => setOpen(false)}
  title="Dialog title"
  description="A description for screen readers."
  footer={
    <>
      <MaskedButton variant="ghost" onClick={() => setOpen(false)}>Cancel</MaskedButton>
      <MaskedButton onClick={() => setOpen(false)}>Confirm</MaskedButton>
    </>
  }
>
  Modal content goes here.
</MaskedModal>`

const alertCode = `<MaskedModal
  variant="alert"
  open={open}
  onClose={() => setOpen(false)}
  title="Delete project?"
  footer={
    <>
      <MaskedButton variant="ghost" onClick={() => setOpen(false)}>Cancel</MaskedButton>
      <MaskedButton colorTheme="red" onClick={handleDelete}>Delete</MaskedButton>
    </>
  }
>
  This action cannot be undone.
</MaskedModal>

/* 'alert' → role="alertdialog", sem fechar por overlay/Escape/× */`

const paletteCode = `const [open, setOpen] = useState(false)

<MaskedCommandPalette
  open={open}
  onOpenChange={setOpen}
  hotkey="k" // Ctrl/⌘+K abre e fecha
  placeholder="Type a command..."
  items={[
    { id: 'home', label: 'Go to Home', group: 'Navigate', shortcut: 'G H', onSelect: () => {} },
    { id: 'theme', label: 'Toggle theme', group: 'Actions', shortcut: 'T', onSelect: () => {} }
  ]}
/>`

const notificationsCode = `const [items, setItems] = useState([
  { id: '1', title: 'New comment', description: 'On "Masked Cards"', time: '2 min', unread: true },
  { id: '2', title: 'Deploy finished', description: 'Production build #42', time: '1 h', unread: true },
  { id: '3', title: 'Welcome', description: 'Your account is ready.', time: '2 d' }
])

<MaskedNotificationCenter
  notifications={items.map((n) => ({
    ...n,
    onClick: () => setItems((prev) => prev.map((item) => (item.id === n.id ? { ...item, unread: false } : item)))
  }))}
  markAllReadLabel="Mark all read"
  onMarkAllRead={() => setItems((prev) => prev.map((item) => ({ ...item, unread: false })))}
  clearLabel="Clear"
  onClear={() => setItems([])}
/>`

const userMenuCode = `<MaskedUserMenu
  name="Renato Minoita"
  email="renato@example.com"
  status="online"
  showName
  items={[
    { id: 'profile', label: 'Profile', onSelect: () => {} },
    { id: 'settings', label: 'Settings', shortcut: '⌘,', onSelect: () => {} },
    { type: 'separator' },
    { id: 'logout', label: 'Log out', danger: true, onSelect: () => {} }
  ]}
/>`

const dropdownCode = `<MaskedDropdownMenu
  trigger={<span>Open menu</span>}
  items={[
    { id: 'edit', label: 'Edit', shortcut: '⌘E', onSelect: () => {} },
    { id: 'duplicate', label: 'Duplicate', onSelect: () => {} },
    { type: 'separator' },
    { id: 'delete', label: 'Delete', danger: true, onSelect: () => {} }
  ]}
/>

/* mode="context" → botão direito abre o menu no cursor */`

const contextCode = `<MaskedDropdownMenu
  mode="context"
  items={[
    { id: 'copy', label: 'Copy', onSelect: () => {} },
    { id: 'paste', label: 'Paste', onSelect: () => {} }
  ]}
>
  <div>Right-click me</div>
</MaskedDropdownMenu>`

export function OverlaysIISection() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [alertOpen, setAlertOpen] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const NOTIFICATIONS = [
    { id: '1', title: 'Deploy finished', description: 'masked-components@2.2.0 is live.', time: '2 min', unread: true },
    { id: '2', title: 'New star on GitHub', description: 'Someone starred the repo.', time: '1 h', unread: true },
    { id: '3', title: 'Welcome', description: 'Your account is ready.', time: '2 d' }
  ]

  return (
    <MaskedSection
      id="overlays-ii"
      title={
        <MaskedAnimation inline variant="revealGlideRight" trigger="always" delay={0.1}>
          Overlays II
        </MaskedAnimation>
      }
      description={
        <MaskedAnimation inline variant="revealGlideRight" trigger="always" delay={0.2}>
          Dialogs, command palette, notification center and menus — the interactive layer of the library.
        </MaskedAnimation>
      }
    >
      <DemoStack>
        <MaskedAnimation variant="revealGlideRight" trigger="scroll" delay={0.3}>
          <InfoNote>
            The command palette hotkey (<code>Ctrl/⌘+K</code>) is global — it works anywhere on the page while this tab is mounted.
          </InfoNote>
        </MaskedAnimation>

        <DemoCard title="Modal — dialog" description="Focus-trapped dialog with overlay, Escape and footer actions." code={modalCode}>
          <PreviewRow>
            <MaskedButton onClick={() => setDialogOpen(true)}>Open dialog</MaskedButton>
          </PreviewRow>
          <MaskedModal
            open={dialogOpen}
            onClose={() => setDialogOpen(false)}
            title="Dialog title"
            description="A description for screen readers."
            footer={
              <>
                <MaskedButton variant="ghost" onClick={() => setDialogOpen(false)}>Cancel</MaskedButton>
                <MaskedButton onClick={() => setDialogOpen(false)}>Confirm</MaskedButton>
              </>
            }
          >
            Modal content goes here. Focus is trapped inside while open.
          </MaskedModal>
        </DemoCard>

        <DemoCard title="Modal — alert" description="alertdialog: no overlay/Escape close — the user must choose." code={alertCode}>
          <PreviewRow>
            <MaskedButton colorTheme="red" onClick={() => setAlertOpen(true)}>Delete project</MaskedButton>
          </PreviewRow>
          <MaskedModal
            variant="alert"
            open={alertOpen}
            onClose={() => setAlertOpen(false)}
            title="Delete project?"
            footer={
              <>
                <MaskedButton variant="ghost" onClick={() => setAlertOpen(false)}>Cancel</MaskedButton>
                <MaskedButton
                  colorTheme="red"
                  onClick={() => {
                    setAlertOpen(false)
                    toast.success('Project deleted')
                  }}
                >
                  Delete
                </MaskedButton>
              </>
            }
          >
            This action cannot be undone.
          </MaskedModal>
        </DemoCard>

        <DemoCard title="Command palette" description="Ctrl/⌘+K opens a searchable command list with groups and shortcuts." code={paletteCode}>
          <PreviewRow>
            <MaskedButton variant="outline" onClick={() => setPaletteOpen(true)}>Open palette (⌘K)</MaskedButton>
          </PreviewRow>
          <MaskedCommandPalette
            open={paletteOpen}
            onOpenChange={setPaletteOpen}
            hotkey="k"
            placeholder="Type a command..."
            items={[
              { id: 'playground', label: 'Go to Playground', group: 'Navigate', shortcut: 'G P', onSelect: () => document.querySelector('#playground')?.scrollIntoView({ behavior: 'smooth' }) },
              { id: 'install', label: 'Go to Install', group: 'Navigate', shortcut: 'G I', onSelect: () => document.querySelector('#install')?.scrollIntoView({ behavior: 'smooth' }) },
              { id: 'toast', label: 'Show a toast', group: 'Actions', shortcut: 'T', onSelect: () => toast.success('Hello from the palette') }
            ]}
          />
        </DemoCard>

        <DemoCard title="Notification center" description="Bell trigger with unread badge, mark-all-read and clear." code={notificationsCode}>
          <PreviewRow>
            <MaskedNotificationCenter notifications={NOTIFICATIONS} align="start" />
          </PreviewRow>
        </DemoCard>

        <DemoCard title="User menu" description="Avatar trigger with header, items, separators and danger actions." code={userMenuCode}>
          <PreviewRow>
            <MaskedUserMenu
              name="Renato Minoita"
              email="renato@example.com"
              status="online"
              showName
              items={[
                { id: 'profile', label: 'Profile', onSelect: () => toast.info('Profile') },
                { id: 'settings', label: 'Settings', shortcut: '⌘,', onSelect: () => toast.info('Settings') },
                { type: 'separator' },
                { id: 'logout', label: 'Log out', danger: true, onSelect: () => toast.info('Logged out') }
              ]}
            />
          </PreviewRow>
        </DemoCard>

        <DemoCard title="Dropdown menu" description="WAI-ARIA menu with icons, shortcuts, separators and danger items." code={dropdownCode}>
          <PreviewRow>
            <MaskedDropdownMenu
              trigger={<span>Open menu</span>}
              items={[
                { id: 'edit', label: 'Edit', shortcut: '⌘E', onSelect: () => toast.info('Edit') },
                { id: 'duplicate', label: 'Duplicate', onSelect: () => toast.info('Duplicate') },
                { type: 'separator' },
                { id: 'delete', label: 'Delete', danger: true, onSelect: () => toast.info('Delete') }
              ]}
            />
          </PreviewRow>
        </DemoCard>

        <DemoCard title="Context menu" description="mode=&quot;context&quot;: right-click opens the menu at the cursor." code={contextCode}>
          <PreviewRow>
            <MaskedDropdownMenu
              mode="context"
              items={[
                { id: 'copy', label: 'Copy', onSelect: () => toast.info('Copy') },
                { id: 'paste', label: 'Paste', onSelect: () => toast.info('Paste') }
              ]}
            >
              <div style={{ padding: '24px 32px', border: '1px dashed currentColor', borderRadius: 12 }}>
                Right-click me
              </div>
            </MaskedDropdownMenu>
          </PreviewRow>
        </DemoCard>

        <InfoNote>
          The command palette hotkey (<code>Ctrl/⌘+K</code>) is global — it works anywhere on the page while this tab is mounted.
        </InfoNote>
      </DemoStack>
    </MaskedSection>
  )
}

export default OverlaysIISection
