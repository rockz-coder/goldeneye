import type { Block } from 'payload'

import { sectionBaseFields } from './shared'

/** 11. Related projects: cards of other properties (chosen automatically later). */
export const RelatedProjectsBlock: Block = {
  slug: 'relatedProjects',
  dbName: 'related', // short database table name
  interfaceName: 'RelatedProjectsBlock',
  labels: { singular: 'Related projects', plural: 'Related projects' },
  fields: [
    ...sectionBaseFields('You may also like'),
    {
      name: 'count',
      type: 'number',
      label: 'Number of cards',
      defaultValue: 3,
      min: 1,
      max: 6,
      admin: { description: 'The properties are picked automatically on the website.' },
    },
  ],
}
