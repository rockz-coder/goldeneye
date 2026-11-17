/**
 * Goldeneye: shared option lists for properties.
 * Used by the admin (collections, builder) and later by the front end.
 */

export const BASE_TYPES = ['land', 'flat', 'hotel'] as const
export type BaseType = (typeof BASE_TYPES)[number]

export const baseTypeOptions: { label: string; value: BaseType }[] = [
  { label: 'Land', value: 'land' },
  { label: 'Flat', value: 'flat' },
  { label: 'Hotel', value: 'hotel' },
]

export const PLOT_STATUSES = ['available', 'reserved', 'sold'] as const
export type PlotStatus = (typeof PLOT_STATUSES)[number]

export const plotStatusOptions: { label: string; value: PlotStatus }[] = [
  { label: 'Available', value: 'available' },
  { label: 'Reserved', value: 'reserved' },
  { label: 'Sold', value: 'sold' },
]

/** Road chips / road fields are only allowed for this base type. */
export const ROAD_BASE_TYPE: BaseType = 'land'

/** Admin sidebar group that holds Properties, Property Types and Property Categories. */
export const PROPERTIES_GROUP = 'Properties'
