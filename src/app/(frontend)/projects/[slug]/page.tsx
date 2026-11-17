import type { Metadata } from 'next'

import { draftMode } from 'next/headers'
import React from 'react'

import { LivePreviewListener } from '@/components/LivePreviewListener'
import { PayloadRedirects } from '@/components/PayloadRedirects'
import { EnquiryCard } from '@/components/property/EnquiryCard'
import { InPageNav } from '@/components/property/InPageNav'
import { KeyFacts } from '@/components/property/KeyFacts'
import { Overview } from '@/components/property/Overview'
import { PlotExplorer } from '@/components/property/PlotExplorer'
import { PropertyHero } from '@/components/property/PropertyHero'
import { propertyStrings as t } from '@/components/property/strings'
import { ROAD_BASE_TYPE } from '@/lib/property/constants'
import { getProjectPageData, getPublishedProjectSlugs } from '@/lib/property/pageData'
import { getServerSideURL } from '@/utilities/getURL'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { getCachedGlobal } from '@/utilities/getGlobals'

/*
 * Goldeneye: single property page, e.g. /projects/goldeneye-green-valley
 * Built so far (step 3b): hero, key facts, overview, Pick your plot, Price & instalments.
 * The template sections (Master plan, Gallery, …) come in a later step.
 */

export async function generateStaticParams() {
  const slugs = await getPublishedProjectSlugs()
  return slugs.map((slug) => ({ slug }))
}

type Args = { params: Promise<{ slug?: string }> }

export default async function ProjectPage({ params }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = '' } = await params
  const decodedSlug = decodeURIComponent(slug)
  const url = `/projects/${decodedSlug}`

  const data = await getProjectPageData(decodedSlug, draft)
  if (!data) return <PayloadRedirects url={url} />

  const { project, baseType, plotTabs } = data
  const header = await getCachedGlobal('header', 1)()
  const hasPlots = plotTabs.some((tab) =>
    tab.rows.some((row) => row.cells.some((cell) => cell.kind === 'box')),
  )
  const hasOverview = Boolean(
    project.secondSection?.title ||
    project.secondSection?.text ||
    project.secondSection?.facts?.length ||
    project.secondSection?.amenities?.length,
  )

  const navItems = [
    ...(hasOverview ? [{ id: 'overview', label: t.nav.overview }] : []),
    ...(hasPlots
      ? [
          { id: 'plots', label: t.nav.plots },
          { id: 'calc', label: t.nav.calc },
        ]
      : []),
  ]

  return (
    <article className="bg-ge-paper pb-24 font-body text-ge-ink">
      <PayloadRedirects disableNotFound url={url} />
      {draft && <LivePreviewListener />}

      <PropertyHero hasPlots={hasPlots} project={project} />
      <KeyFacts project={project} />
      <InPageNav items={navItems} />

      <div className="ge-wrap flex flex-wrap items-start gap-10 pt-12">
        <main className="flex min-w-0 flex-[999_1_640px] flex-col gap-[88px]">
          <Overview project={project} />
          {hasPlots && <PlotExplorer isLand={baseType === ROAD_BASE_TYPE} tabs={plotTabs} />}
        </main>
        <div className="min-w-0 flex-[1_1_300px]">
          <EnquiryCard contact={header?.contact} cta={header?.cta} project={project} />
        </div>
      </div>
    </article>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { isEnabled: draft } = await draftMode()
  const { slug = '' } = await params
  const data = await getProjectPageData(decodeURIComponent(slug), draft)
  const project = data?.project
  if (!project) return { title: 'Goldeneye Developers Limited' }

  const title = `${project.title} | Goldeneye Developers Limited`
  const description = (project.secondSection?.text || project.location || '').slice(0, 160)
  const image =
    project.featuredImage && typeof project.featuredImage === 'object'
      ? project.featuredImage.sizes?.og?.url || project.featuredImage.url
      : null

  return {
    title,
    description,
    openGraph: mergeOpenGraph({
      title,
      description,
      url: `/projects/${project.slug}`,
      ...(image ? { images: [{ url: getServerSideURL() + image }] } : {}),
    }),
  }
}
