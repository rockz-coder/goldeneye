import type { Block } from 'payload'

import { sectionBaseFields } from './shared'

/** 2. Plot layouts: one tab per plot size, each with a drawing and key facts. */
export const PlotLayoutsBlock: Block = {
  slug: 'plotLayouts',
  interfaceName: 'PlotLayoutsBlock',
  labels: { singular: 'Plot layouts', plural: 'Plot layouts' },
  fields: [
    ...sectionBaseFields('Plot layouts'),
    {
      name: 'items',
      type: 'array',
      label: 'Layouts',
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'tabLabel',
              type: 'text',
              label: 'Tab label',
              localized: true,
              required: true,
              admin: { width: '30%', placeholder: '5 katha' },
            },
            {
              name: 'title',
              type: 'text',
              label: 'Title',
              localized: true,
              admin: { width: '40%', placeholder: '5 katha plot · 50 × 72 ft' },
            },
            {
              name: 'size',
              type: 'text',
              label: 'Size',
              localized: true,
              admin: { width: '30%', placeholder: '3,600 sqft' },
            },
          ],
        },
        {
          name: 'image',
          type: 'upload',
          label: 'Layout drawing',
          relationTo: 'media',
        },
        {
          name: 'notes',
          type: 'textarea',
          label: 'Notes',
          localized: true,
          admin: {
            rows: 3,
            placeholder:
              '6-storey or duplex villa. FAR 3.0 · 60% coverage. Faces the 40 ft avenue.',
          },
        },
      ],
    },
  ],
}
