// /solutions — 识律解决方案面：能力 + 六套件 + 当前边界。
// 数据：src/data/solutions.ts（id 集合须与 fd-lex/docs/product-lineup.json 对齐）。
import { Link } from 'react-router-dom'

import Layout from '../components/Layout'
import { useTranslation } from '../i18n-react'
import {
  CAPABILITIES,
  DELIVERY,
  MARKET_BASE,
  PLATFORM_MARKET,
  SUITES,
} from '../data/solutions'

function Solutions() {
  const { t, i18n } = useTranslation()
  const zh = i18n.language.startsWith('zh')
  const pick = (a: string, b: string) => (zh ? a : b)
  const visibleSuites = SUITES.filter((s) => s.published)

  return (
    <Layout>
      <section className="bg-field text-white">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <p className="text-xs tracking-wider text-white/60">{t('solutions.eyebrow')}</p>
          <h1 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
            {t('solutions.title')}
          </h1>
          <p className="mt-5 max-w-3xl text-[15px] leading-loose text-white/75">
            {t('solutions.lede')}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={PLATFORM_MARKET}
              className="rounded-md bg-white px-5 py-2.5 text-sm font-medium text-field transition-colors hover:bg-mist"
            >
              {t('solutions.ctaMarket')}
            </a>
            <Link
              to="/docs"
              className="rounded-md border border-white/30 px-5 py-2.5 text-sm text-white transition-colors hover:border-white/60"
            >
              {t('solutions.ctaDocs')}
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <h2 className="font-display text-2xl font-semibold">{t('solutions.capabilitiesTitle')}</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-soft">
            {t('solutions.capabilitiesLede')}
          </p>
          <ul className="mt-8 divide-y divide-line border-y-2 border-ink">
            {CAPABILITIES.map((c) => (
              <li key={c.id} className="grid gap-2 py-5 lg:grid-cols-12 lg:gap-6">
                <div className="lg:col-span-3">
                  <p className="font-display text-[15px] font-semibold">{pick(c.name, c.name_en)}</p>
                  <p className="mt-1 text-xs text-ink-soft">{c.surface}</p>
                </div>
                <p className="text-sm leading-relaxed text-ink-soft lg:col-span-9">
                  {pick(c.desc, c.desc_en)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <h2 className="font-display text-2xl font-semibold">{t('solutions.deliveryTitle')}</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-soft">
            {t('solutions.deliveryLede')}
          </p>
          <ul className="mt-8 divide-y divide-line border-y-2 border-ink">
            {DELIVERY.map((c) => (
              <li key={c.id} className="grid gap-2 py-5 lg:grid-cols-12 lg:gap-6">
                <div className="lg:col-span-3">
                  <p className="font-display text-[15px] font-semibold">{pick(c.name, c.name_en)}</p>
                  <p className="mt-1 text-xs text-ink-soft">{c.surface}</p>
                </div>
                <p className="text-sm leading-relaxed text-ink-soft lg:col-span-9">
                  {pick(c.desc, c.desc_en)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <h2 className="font-display text-2xl font-semibold">{t('solutions.suitesTitle')}</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-soft">
            {t('solutions.suitesLede')}
          </p>
          <div className="mt-8 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2">
            {visibleSuites.map((s) => (
              <article key={s.id} className="flex flex-col bg-white p-6">
                <h3 className="font-display text-lg font-semibold">{pick(s.name, s.name_en)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {pick(s.scenario, s.scenario_en)}
                </p>
                <ul className="mt-4 space-y-1.5 text-sm">
                  {(zh ? s.deliverables : s.deliverables_en).map((d) => (
                    <li key={d} className="flex gap-2">
                      <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-soft" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-5">
                  <a
                    href={`${MARKET_BASE}/${s.packId}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
                  >
                    {t('solutions.install')} <span aria-hidden>→</span>
                  </a>
                  <p className="mt-1 text-xs text-ink-soft">{pick(s.packName, s.packName_en)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <h2 className="font-display text-2xl font-semibold">{t('solutions.boundaryTitle')}</h2>
          <ul className="mt-5 max-w-3xl space-y-3 text-sm leading-relaxed text-ink-soft">
            <li>{t('solutions.boundaryAsr')}</li>
            <li>{t('solutions.boundaryWage')}</li>
          </ul>
          <p className="mt-6 text-xs text-ink-soft">{t('solutions.boundaryNote')}</p>
        </div>
      </section>
    </Layout>
  )
}

export default Solutions
