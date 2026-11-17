import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import type { Project } from '@/payload-types'

import type { BaseType, PlotStatus } from './constants'
import {
  type CategoryDefaults,
  type Locale,
  normalizeSection,
  numberCells,
  resolveCell,
  usedCategoryIds,
} from './section'

/* Goldeneye: loads one property for the front end and turns its plot grid into plain data. */

export type PlotCell =
  | { id: string; kind: 'empty' }
  | { id: string; kind: 'road' }
  | {
      id: string
      kind: 'box'
      label: string
      categoryId: string
      title: string
      chipLabel: string
      size: number | null
      facing: string
      roadFt: number | null
      price: number | null
      cornerPremium: boolean
      status: PlotStatus
    }

export type PlotRow = { id: string; isRoad: boolean; cells: PlotCell[] }
export type PlotTab = { id: string; name: string; maxColumns: number; rows: PlotRow[] }

export type ProjectPageData = {
  project: Project
  baseType: BaseType | null
  plotTabs: PlotTab[]
}

const findProject = cache(async (slug: string, draft: boolean) => {
  const payload = await getPayload({ config: configPromise })
  const result = await payload.find({
    collection: 'projects',
    draft,
    limit: 1,
    depth: 1,
    locale: 'en',
    overrideAccess: draft,
    pagination: false,
    where: { slug: { equals: slug } },
  })
  return result.docs[0] || null
})

export const getProjectPageData = cache(
  async (slug: string, draft: boolean, locale: Locale = 'en'): Promise<ProjectPageData | null> => {
    const project = await findProject(slug, draft)
    if (!project) return null

    const payload = await getPayload({ config: configPromise })
    const section = normalizeSection(project.propertySection)
    const ids = usedCategoryIds(section)

    let categories: CategoryDefaults[] = []
    if (ids.length) {
      const found = await payload.find({
        collection: 'property-categories',
        where: { id: { in: ids } },
        depth: 0,
        limit: ids.length,
        locale,
        pagination: false,
      })
      categories = found.docs.map((doc) => ({
        id: String(doc.id),
        title: doc.title,
        chipLabel: doc.chipLabel,
        sizeSq: doc.sizeSq,
        facing: doc.facing,
        roadFt: doc.roadFt,
        price: doc.price,
        cornerPremium: doc.cornerPremium,
        status: doc.status as PlotStatus,
      }))
    }
    const byId = new Map(categories.map((c) => [c.id, c]))

    const plotTabs: PlotTab[] = section.tabs.map((tab) => {
      const labels = numberCells(tab)
      return {
        id: tab.id,
        name: tab.name,
        maxColumns: Math.max(1, ...tab.rows.filter((r) => !r.isRoad).map((r) => r.columns)),
        rows: tab.rows.map((row) => ({
          id: row.id,
          isRoad: row.isRoad,
          cells: row.isRoad
            ? []
            : row.cells.map((cell): PlotCell => {
                if (cell.kind === 'empty') return { id: cell.id, kind: 'empty' }
                if (cell.kind === 'road') return { id: cell.id, kind: 'road' }
                const r = resolveCell(cell, byId, locale)
                if (r.missingCategory) return { id: cell.id, kind: 'empty' }
                return {
                  id: cell.id,
                  kind: 'box',
                  label: labels.get(cell.id) || '',
                  categoryId: String(cell.categoryId),
                  title: r.title,
                  chipLabel: r.chipLabel,
                  size: r.size,
                  facing: r.facing,
                  roadFt: r.roadFt,
                  price: r.price,
                  cornerPremium: r.cornerPremium,
                  status: r.status,
                }
              }),
        })),
      }
    })

    const type = project.propertyType
    const baseType = type && typeof type === 'object' ? (type.baseType as BaseType) : null

    return { project, baseType, plotTabs }
  },
)

/** Published property slugs (for static pages at build time). */
export const getPublishedProjectSlugs = async (): Promise<string[]> => {
  const payload = await getPayload({ config: configPromise })
  const result = await payload.find({
    collection: 'projects',
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: { slug: true },
  })
  return result.docs.map((doc) => doc.slug).filter((slug): slug is string => Boolean(slug))
}
