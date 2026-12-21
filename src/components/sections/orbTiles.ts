/**
 * Procedurally drawn "work sample" tiles for the hero orb, in the APEX palette.
 * Every tile is drawn into one canvas atlas so the whole orb uses a single texture.
 * Swap these for real portfolio images later if you like (same atlas idea).
 */

export const TILE_W = 300;
export const TILE_H = 210;
export const ATLAS_COLS = 6;

const G = '#ffc900';
const K = '#080908';
const W = '#f5f3ef';
const D2 = '#15161a';
const D3 = '#24262b';
const MUTED = '#8b8a85';

type Ctx = CanvasRenderingContext2D;
type Fonts = { display: string; sans: string };
type Tile = { label: string; draw: (c: Ctx, f: Fonts) => void };

const rr = (c: Ctx, x: number, y: number, w: number, h: number, r: number, fill: string | CanvasGradient) => {
  c.fillStyle = fill;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
};
const bg = (c: Ctx, fill: string | CanvasGradient) => {
  c.fillStyle = fill;
  c.fillRect(0, 0, TILE_W, TILE_H);
};
const lines = (c: Ctx, x: number, y: number, widths: number[], color: string, h = 7, gap = 14) =>
  widths.forEach((w, i) => rr(c, x, y + i * gap, w, h, h / 2, color));
const text = (c: Ctx, s: string, x: number, y: number, font: string, color: string, align: CanvasTextAlign = 'left') => {
  c.font = font;
  c.fillStyle = color;
  c.textAlign = align;
  c.textBaseline = 'alphabetic';
  c.fillText(s, x, y);
};
const lin = (c: Ctx, x0: number, y0: number, x1: number, y1: number, stops: string[]) => {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s));
  return g;
};

export const TILES: Tile[] = [
  {
    label: 'Brand Identity',
    draw: (c, f) => {
      bg(c, K);
      text(c, 'APEX', 150, 118, `900 64px ${f.display}`, W, 'center');
      rr(c, 105, 136, 90, 6, 3, G);
      text(c, 'CREATIVE', 150, 166, `700 13px ${f.sans}`, G, 'center');
    },
  },
  {
    label: 'Colour Palette',
    draw: (c, f) => {
      bg(c, W);
      [G, K, '#e8e2d2', '#ffe27a', D3].forEach((col, i) => rr(c, 18 + i * 54, 30, 46, 110, 10, col));
      text(c, 'Palette 01', 18, 175, `700 15px ${f.sans}`, K);
      text(c, '#FFC900', 282, 175, `600 13px ${f.sans}`, MUTED, 'right');
    },
  },
  {
    label: 'Typography',
    draw: (c, f) => {
      bg(c, '#efe9da');
      text(c, 'Aa', 22, 140, `900 110px ${f.display}`, K);
      lines(c, 200, 52, [80, 60, 72, 50], K, 6, 16);
      text(c, 'Montserrat Black', 22, 188, `700 13px ${f.sans}`, '#6d6a62');
    },
  },
  {
    label: 'Growth Dashboard',
    draw: (c, f) => {
      bg(c, D2);
      text(c, 'Growth', 20, 34, `700 15px ${f.sans}`, W);
      [40, 62, 50, 88, 76, 118, 140].forEach((h, i) => rr(c, 22 + i * 38, 185 - h, 24, h, 5, i === 6 ? G : D3));
    },
  },
  {
    label: 'Campaign Analytics',
    draw: (c, f) => {
      bg(c, W);
      text(c, 'Reach', 20, 34, `700 15px ${f.sans}`, K);
      c.strokeStyle = G;
      c.lineWidth = 5;
      c.lineJoin = 'round';
      c.beginPath();
      [[20, 170], [70, 140], [110, 150], [160, 100], [210, 112], [280, 50]].forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
      c.stroke();
      c.lineTo(280, 190);
      c.lineTo(20, 190);
      c.fillStyle = 'rgba(255,201,0,0.15)';
      c.fill();
    },
  },
  {
    label: 'Social Post',
    draw: (c, f) => {
      bg(c, D3);
      rr(c, 18, 18, 120, 174, 12, lin(c, 18, 18, 138, 192, [G, '#ff9d00']));
      text(c, 'NEW', 34, 60, `900 26px ${f.display}`, K);
      text(c, 'DROP', 34, 88, `900 26px ${f.display}`, K);
      lines(c, 156, 34, [110, 90, 120, 70, 100], '#3b3e45', 8, 22);
    },
  },
  {
    label: 'Website Design',
    draw: (c, f) => {
      bg(c, W);
      rr(c, 0, 0, TILE_W, 26, 0, K);
      [10, 20, 30].forEach((x) => rr(c, x, 10, 6, 6, 3, G));
      text(c, 'Build brands', 20, 78, `900 26px ${f.display}`, K);
      text(c, 'that last.', 20, 108, `900 26px ${f.display}`, K);
      rr(c, 20, 130, 96, 30, 15, G);
      rr(c, 124, 130, 80, 30, 15, D3);
      rr(c, 222, 44, 62, 120, 10, '#e6dfcc');
    },
  },
  {
    label: 'Poster Design',
    draw: (c) => {
      bg(c, K);
      c.fillStyle = G;
      c.beginPath();
      c.arc(150, 105, 70, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = K;
      c.beginPath();
      c.moveTo(150, 52);
      c.lineTo(200, 150);
      c.lineTo(100, 150);
      c.closePath();
      c.fill();
    },
  },
  {
    label: '3D Render',
    draw: (c) => {
      bg(c, lin(c, 0, 0, 0, TILE_H, ['#1d1e22', K]));
      const g = c.createRadialGradient(130, 85, 8, 150, 105, 80);
      g.addColorStop(0, '#fff3c2');
      g.addColorStop(0.35, G);
      g.addColorStop(1, '#7a5600');
      c.fillStyle = g;
      c.beginPath();
      c.arc(150, 105, 68, 0, Math.PI * 2);
      c.fill();
    },
  },
  {
    label: 'Pattern System',
    draw: (c) => {
      bg(c, G);
      c.fillStyle = K;
      for (let i = -TILE_H; i < TILE_W; i += 34) {
        c.beginPath();
        c.moveTo(i, 0);
        c.lineTo(i + 16, 0);
        c.lineTo(i + 16 + TILE_H, TILE_H);
        c.lineTo(i + TILE_H, TILE_H);
        c.fill();
      }
    },
  },
  {
    label: 'Mobile App',
    draw: (c, f) => {
      bg(c, '#e9e3d3');
      rr(c, 100, 14, 100, 182, 16, K);
      rr(c, 108, 30, 84, 56, 8, G);
      lines(c, 110, 100, [70, 54, 64], '#3b3e45', 7, 16);
      rr(c, 110, 160, 80, 22, 11, W);
      text(c, 'iOS', 20, 40, `700 14px ${f.sans}`, '#6d6a62');
    },
  },
  {
    label: 'Business Card',
    draw: (c, f) => {
      bg(c, D2);
      c.save();
      c.translate(150, 105);
      c.rotate(-0.12);
      rr(c, -110, -62, 220, 124, 10, W);
      text(c, 'APEX', -92, -18, `900 26px ${f.display}`, K);
      rr(c, -92, -6, 40, 4, 2, G);
      lines(c, -92, 18, [110, 80], '#b9b4a6', 6, 14);
      c.restore();
    },
  },
  {
    label: 'Content Calendar',
    draw: (c, f) => {
      bg(c, W);
      text(c, 'Content Plan', 18, 30, `700 15px ${f.sans}`, K);
      for (let r = 0; r < 4; r++)
        for (let col = 0; col < 7; col++) {
          const on = (r * 7 + col) % 5 === 1;
          rr(c, 18 + col * 39, 46 + r * 39, 33, 33, 7, on ? G : '#e7e1d1');
        }
    },
  },
  {
    label: 'SEO',
    draw: (c, f) => {
      bg(c, W);
      rr(c, 18, 18, 264, 32, 16, '#e7e1d1');
      text(c, 'apex creative', 36, 40, `600 14px ${f.sans}`, K);
      [64, 112, 160].forEach((y, i) => {
        rr(c, 18, y, i === 0 ? 150 : 120, 9, 4, i === 0 ? G : '#3b6fd8');
        lines(c, 18, y + 18, [250, 200], '#c9c3b4', 6, 12);
      });
    },
  },
  {
    label: 'Brand Voice',
    draw: (c, f) => {
      bg(c, G);
      text(c, 'Ideas.', 20, 70, `900 38px ${f.display}`, K);
      text(c, 'Visuals.', 20, 112, `900 38px ${f.display}`, K);
      text(c, 'Impact.', 20, 154, `900 38px ${f.display}`, W);
    },
  },
  {
    label: 'UI Components',
    draw: (c) => {
      bg(c, D2);
      rr(c, 20, 26, 110, 34, 17, G);
      rr(c, 140, 26, 110, 34, 17, D3);
      rr(c, 20, 76, 56, 30, 15, G);
      c.fillStyle = W;
      c.beginPath();
      c.arc(61, 91, 11, 0, Math.PI * 2);
      c.fill();
      rr(c, 92, 80, 190, 22, 11, D3);
      rr(c, 92, 80, 120, 22, 11, '#5a4a12');
      rr(c, 20, 124, 262, 66, 12, D3);
    },
  },
  {
    label: 'Gradient Art',
    draw: (c) => {
      bg(c, lin(c, 0, 0, TILE_W, TILE_H, ['#fff6d6', G, '#ff8a00', '#3a1d00']));
    },
  },
  {
    label: 'Logo Mark',
    draw: (c) => {
      bg(c, W);
      c.fillStyle = K;
      c.beginPath();
      c.moveTo(150, 30);
      c.lineTo(218, 172);
      c.lineTo(82, 172);
      c.closePath();
      c.fill();
      c.fillStyle = G;
      c.beginPath();
      c.moveTo(150, 30);
      c.lineTo(174, 80);
      c.lineTo(126, 80);
      c.closePath();
      c.fill();
    },
  },
  {
    label: 'KPI Report',
    draw: (c, f) => {
      bg(c, D2);
      c.lineWidth = 14;
      c.strokeStyle = D3;
      c.beginPath();
      c.arc(90, 105, 52, 0, Math.PI * 2);
      c.stroke();
      c.strokeStyle = G;
      c.lineCap = 'round';
      c.beginPath();
      c.arc(90, 105, 52, -Math.PI / 2, Math.PI * 1.1);
      c.stroke();
      lines(c, 170, 70, [100, 70, 86, 60], '#3b3e45', 8, 20);
      text(c, 'Q4', 90, 113, `800 22px ${f.sans}`, W, 'center');
    },
  },
  {
    label: 'Packaging',
    draw: (c, f) => {
      bg(c, '#efe9da');
      rr(c, 70, 34, 70, 150, 12, K);
      rr(c, 160, 54, 70, 130, 12, G);
      text(c, 'A', 105, 120, `900 40px ${f.display}`, G, 'center');
      text(c, 'A', 195, 130, `900 40px ${f.display}`, K, 'center');
    },
  },
  {
    label: 'Motion Design',
    draw: (c, f) => {
      bg(c, K);
      text(c, 'Timeline', 18, 30, `700 14px ${f.sans}`, MUTED);
      [0, 1, 2, 3].forEach((r) => {
        rr(c, 18, 50 + r * 34, 264, 22, 6, D2);
        rr(c, 30 + r * 40, 50 + r * 34, 90 + r * 10, 22, 6, r % 2 ? '#5a4a12' : G);
      });
      rr(c, 180, 42, 3, 150, 1, W);
    },
  },
  {
    label: 'Letterform',
    draw: (c, f) => {
      bg(c, G);
      text(c, 'A', 150, 190, `900 210px ${f.display}`, K, 'center');
    },
  },
  {
    label: 'Ad Creative',
    draw: (c, f) => {
      bg(c, W);
      rr(c, 18, 18, 264, 120, 12, lin(c, 18, 18, 282, 138, [K, D3]));
      text(c, 'Stand out.', 36, 88, `900 30px ${f.display}`, G);
      rr(c, 18, 152, 110, 36, 18, K);
      text(c, 'Learn more', 73, 175, `700 13px ${f.sans}`, W, 'center');
    },
  },
  {
    label: 'Photo Direction',
    draw: (c) => {
      bg(c, lin(c, 0, 0, 0, TILE_H, ['#f3d27a', '#c98a2a', '#3d2a12']));
      c.fillStyle = 'rgba(8,9,8,0.85)';
      c.beginPath();
      c.moveTo(0, 210);
      c.lineTo(90, 110);
      c.lineTo(150, 160);
      c.lineTo(210, 90);
      c.lineTo(300, 210);
      c.fill();
      c.fillStyle = '#fff3c2';
      c.beginPath();
      c.arc(230, 52, 20, 0, Math.PI * 2);
      c.fill();
    },
  },
];

/** Draw every tile into one atlas canvas (rounded, transparent corners). */
export function drawTileAtlas(fonts: Fonts): HTMLCanvasElement {
  const rows = Math.ceil(TILES.length / ATLAS_COLS);
  const canvas = document.createElement('canvas');
  canvas.width = TILE_W * ATLAS_COLS;
  canvas.height = TILE_H * rows;
  const c = canvas.getContext('2d')!;

  TILES.forEach((tile, i) => {
    const x = (i % ATLAS_COLS) * TILE_W;
    const y = Math.floor(i / ATLAS_COLS) * TILE_H;
    c.save();
    c.translate(x, y);
    c.beginPath();
    c.roundRect(2, 2, TILE_W - 4, TILE_H - 4, 16);
    c.clip();
    tile.draw(c, fonts);
    c.restore();
  });
  return canvas;
}
