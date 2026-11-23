import type { Metadata } from 'next'
import { getServerSideURL } from './getURL'

// Goldeneye: site name, text and share image of GCL Property
const defaultOpenGraph: Metadata['openGraph'] = {
  type: 'website',
  description:
    'RAJUK-approved apartments, planned plot communities and hotel shares by GCL Property, Dhaka.',
  images: [
    {
      url: `${getServerSideURL()}/gcl-og.png`,
    },
  ],
  siteName: 'GCL Property',
  title: 'GCL Property',
}

export const mergeOpenGraph = (og?: Metadata['openGraph']): Metadata['openGraph'] => {
  return {
    ...defaultOpenGraph,
    ...og,
    images: og?.images ? og.images : defaultOpenGraph.images,
  }
}
