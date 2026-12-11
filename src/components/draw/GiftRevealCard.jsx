import { useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Button } from '../../ui/Button.jsx'
import { Card } from '../../ui/Card.jsx'

export function GiftRevealCard({
  giver,
  onClose,
  recipient,
}) {
  const titleId = useId()
  const revealRef = useRef(null)
  const recipientSizeClass =
    recipient.length > 16
      ? 'text-base sm:text-2xl'
      : recipient.length > 12
        ? 'text-lg sm:text-3xl'
        : recipient.length > 8
          ? 'text-xl sm:text-4xl'
          : 'text-2xl sm:text-5xl'

  useGSAP(
    () => {
      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const reveal = gsap.timeline()

        reveal
          .fromTo(
            '.gift-box',
            { autoAlpha: 0, scale: 0.86, rotateX: -9 },
            {
              autoAlpha: 1,
              scale: 1,
              rotateX: 0,
              duration: 0.65,
              ease: 'back.out(1.4)',
            },
          )
          .fromTo(
            '.gift-tag',
            { rotateY: 180 },
            {
              rotateY: 0,
              duration: 1,
              ease: 'power2.inOut',
            },
            '-=0.12',
          )
      })
      return () => media.revert()
    },
    { scope: revealRef },
  )

  return createPortal(
    <div
      aria-labelledby={titleId}
      aria-modal="true"
      className="fixed inset-0 z-40 flex h-dvh flex-col items-center gap-3 overflow-hidden bg-santa px-4 pb-4 pt-6 text-ink sm:gap-4 sm:px-8 sm:pb-6 sm:pt-8"
      ref={revealRef}
      role="dialog"
    >
      <p className="flex-none text-center font-display text-sm font-bold uppercase tracking-[0.2em] text-cream sm:text-lg">
        {giver}, regarde seul·e
      </p>

      <div className="grid min-h-0 w-full flex-1 place-items-center">
        <Card
          className="gift-box relative aspect-[0.82/1] w-[min(88vw,26rem,48dvh)] p-0 text-center shadow-print sm:aspect-1.25/1 sm:w-[min(88vw,42rem,55dvh)]"
          tone="paper"
        >
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-1/2 z-0 w-[18%] -translate-x-1/2 border-x-4 border-ink bg-candy sm:border-x-[5px]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-[23%] z-10 h-[17%] border-y-4 border-ink bg-candy sm:border-y-[5px]"
          />

          <div className="gift-card-stage absolute left-1/2 top-[46%] z-20 w-[76%] -translate-x-1/2 -translate-y-1/2">
            <div className="gift-tag relative w-full transform-3d">
              <div className="absolute inset-0 rotate-y-180 backface-hidden">
                <Card className="grid h-full min-h-32 place-items-center" tone="paper" />
              </div>
              <Card className="relative w-full backface-hidden px-3 py-5 sm:px-6 sm:py-7">
                <p className="font-display text-sm font-bold uppercase tracking-[0.16em] sm:text-lg sm:tracking-[0.2em]">
                  Tu offres un cadeau à
                </p>
                <h2
                  className={`gift-recipient mt-3 whitespace-nowrap bg-candy px-2 py-2 font-display font-black uppercase text-ink sm:px-5 sm:py-3 ${recipientSizeClass}`}
                  id={titleId}
                >
                  {recipient}
                </h2>
              </Card>
            </div>
          </div>
        </Card>
      </div>

      <Button
        className="w-full max-w-2xl flex-none"
        onClick={onClose}
        size="lg"
        variant="dark"
      >
        Compris, on referme
      </Button>
    </div>,
    document.body,
  )
}
