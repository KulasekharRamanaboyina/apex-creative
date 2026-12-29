import React from 'react';
import type { Cutout } from './content';

/** A cut-out product, `h` em tall. */
export const Product: React.FC<{ item: Cutout; h: number; className?: string; style?: React.CSSProperties }> = ({ item, h, className, style }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={item.src} alt="" draggable={false} className={className} style={{ width: `${h * item.ratio}em`, height: `${h}em`, ...style }} />
);
