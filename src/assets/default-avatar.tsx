import type { AssetDefinition } from '../types.js';

const asset: AssetDefinition = {
  name: 'default-avatar',
  kind: 'svg',
  formats: ['svg', 'png', 'jpg'],
  variants: [
    { suffix: '512x512', width: 512, height: 512 },
    { suffix: '1024x1024', width: 1024, height: 1024 },
  ],
  scales: [1, 2],
  component: ({ width, height, contentWidth, contentHeight, variant }) => {
    const base = Math.min(contentWidth, contentHeight);
    const backgroundColor = '#9a9a9a';
    const color = '#f2f2f2';
    const centerX = Math.round(contentWidth * 0.5);
    const headRadius = Math.round(base * 0.22);
    const headCy = Math.round(contentHeight * 0.4);
    const headStrokeWidth = Math.round(base * 0.06);
    const bodyRx = Math.round(base * 0.36);
    const bodyRy = Math.round(base * 0.5);
    const bodyCy = Math.round(contentHeight * 1.1);

    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width}
        height={height}
        viewBox={`0 0 ${contentWidth} ${contentHeight}`}
        role="img"
        aria-label={`Square grayscale avatar sketch ${variant.suffix}`}
      >
        <rect width={contentWidth} height={contentHeight} fill={backgroundColor} />
        <ellipse cx={centerX} cy={bodyCy} rx={bodyRx} ry={bodyRy} fill={color} />
        <circle cx={centerX} cy={headCy} r={headRadius} fill={color} stroke={backgroundColor} strokeWidth={headStrokeWidth} />
      </svg>
    );
  },
};

export default asset;
