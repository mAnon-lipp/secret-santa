import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { NoSpoilersRibbon } from '../components/brand/NoSpoilersRibbon.jsx'
import { BrandLogo } from '../ui/BrandLogo.jsx'
import { Button } from '../ui/Button.jsx'
import { Card } from '../ui/Card.jsx'
import { Snowflake } from '../ui/Snowflake.jsx'

gsap.registerPlugin(useGSAP)

export function HomePage({ onStart }) {
  const screenRef = useRef(null)

  useGSAP(
    () => {
      const media = gsap.matchMedia()

      media.add('(prefers-reduced-motion: no-preference)', () => {
        const intro = gsap.timeline({
          defaults: { ease: 'power3.out' },
        })

        intro
          .from('.home-ribbon', { duration: 0.65, yPercent: -120 })
          .from('.home-logo', { autoAlpha: 0, duration: 0.7, scale: 0.88 }, '-=0.25')
          .from(
            '.home-title-line',
            { autoAlpha: 0, duration: 0.55, stagger: 0.12, y: 32 },
            '-=0.3',
          )
          .from(
            '.home-note, .home-action',
            { autoAlpha: 0, duration: 0.45, stagger: 0.12, y: 20 },
            '-=0.18',
          )
      })

      return () => media.revert()
    },
    { scope: screenRef },
  )

  return (
    <div
      className="relative flex min-h-dvh flex-col overflow-hidden bg-santa text-cream"
      ref={screenRef}
    >
      <NoSpoilersRibbon className="home-ribbon" />
      <Snowflake className="pointer-events-none absolute left-6 top-48 size-8 text-snow sm:left-12 sm:top-52 sm:size-12" />
      <Snowflake className="pointer-events-none absolute right-8 top-1/3 size-8 text-candy sm:right-16 sm:size-12" />
      <Snowflake className="pointer-events-none absolute bottom-28 right-8 size-8 text-snow sm:bottom-36 sm:right-16 sm:size-12" />

      <main className="relative mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center gap-7 px-6 py-10 text-center sm:gap-9 sm:px-10 sm:py-14">
        <BrandLogo className="home-logo mt-24 w-52 sm:mt-32 sm:w-64" />

        <h1 className="font-display text-6xl font-black uppercase leading-[0.82] tracking-tight text-cream drop-shadow-print sm:text-8xl">
          <span className="home-title-line block">Secret</span>
          <span className="home-title-line block">Santa</span>
        </h1>

        <Card
          className="home-note -rotate-2 px-6 py-4 font-display text-xl font-bold sm:text-2xl"
          tone="paper"
        >
          Pas de cadeau à toi-même, chérie.
        </Card>

        <div className="home-action mt-3 grid w-full justify-items-center gap-4">
          <Button
            className="w-full max-w-xl"
            onClick={onStart}
            size="lg"
          >
            On tire au sort <span aria-hidden="true">✦</span>
          </Button>
          <p className="text-lg font-semibold sm:text-xl">
            3 invité·es minimum
          </p>
        </div>
      </main>
    </div>
  )
}
