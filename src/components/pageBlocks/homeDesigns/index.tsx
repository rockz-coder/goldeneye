import React from 'react'

import { LogoWindow } from './LogoWindow'
import { RedSkyline } from './RedSkyline'
import type { LayoutBlock } from './shared'

/*
 * Goldeneye: the two complete home designs. Pages → (page) → sidebar "Home page design".
 * They use the same page blocks as every other page, only the look is different
 * (styles: src/app/(frontend)/home-designs.css).
 */
export const HomeDesign: React.FC<{
  blocks: LayoutBlock[]
  design: 'logoWindow' | 'redSkyline'
}> = ({ blocks, design }) =>
  design === 'redSkyline' ? <RedSkyline blocks={blocks} /> : <LogoWindow blocks={blocks} />
