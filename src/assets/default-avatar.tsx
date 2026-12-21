import { readFileSync } from 'node:fs';
import type { AssetDefinition } from '../types.js';

const jetBrainsMonoRegular = readFileSync(
  new URL('../../assets/jetbrains-mono/static/JetBrainsMono-Regular.ttf', import.meta.url),
).toString('base64');
const jetBrainsMonoBold = readFileSync(
  new URL('../../assets/jetbrains-mono/static/JetBrainsMono-Bold.ttf', import.meta.url),
).toString('base64');
const jetBrainsMonoFontFaces = `
@font-face {
  font-family: 'JetBrains Mono';
  font-style: normal;
  font-weight: 400;
  src: url('data:font/ttf;base64,${jetBrainsMonoRegular}') format('truetype');
}
@font-face {
  font-family: 'JetBrains Mono';
  font-style: normal;
  font-weight: 700;
  src: url('data:font/ttf;base64,${jetBrainsMonoBold}') format('truetype');
}
`;

const asset: AssetDefinition = {
  name: 'default-avatar',
  kind: 'svg',
  formats: ['svg', 'png', 'jpg'],
  variants: [
    { suffix: '512x512', width: 512, height: 512 },
    { suffix: '1024x1024', width: 1024, height: 1024 },
  ],
  scales: [1, 2],
  component: ({ width, height, contentWidth, contentHeight, outputFormat, scale, variant }) => {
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
    const titleText = 'Default Avatar';
    const metaText = `${variant.suffix} · ${outputFormat.toUpperCase()} · ${scale}x`;
    const titleFontSize = Math.max(20, Math.round(base * 0.03));
    const metaFontSize = Math.max(12, Math.round(base * 0.016));
    const textLeft = Math.max(24, Math.round(base * 0.05));
    const titleY = Math.max(24, Math.round(base * 0.05));
    const metaY = titleY + titleFontSize + Math.max(6, Math.round(base * 0.01));

    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width}
        height={height}
        viewBox={`0 0 ${contentWidth} ${contentHeight}`}
        role="img"
        aria-label={`Square grayscale avatar sketch ${variant.suffix}`}
      >
        <defs>
          <style>{jetBrainsMonoFontFaces}</style>
        </defs>
        <rect width={contentWidth} height={contentHeight} fill={backgroundColor} />
        <text
          x={textLeft}
          y={titleY}
          fontFamily="JetBrains Mono, monospace"
          fontSize={titleFontSize}
          fontWeight={700}
          fill={color}
          dominantBaseline="text-before-edge"
        >
          {titleText}
        </text>
        <text
          x={textLeft}
          y={metaY}
          fontFamily="JetBrains Mono, monospace"
          fontSize={metaFontSize}
          fontWeight={400}
          fill={color}
          dominantBaseline="text-before-edge"
        >
          {metaText}
        </text>
        <ellipse cx={centerX} cy={bodyCy} rx={bodyRx} ry={bodyRy} fill={color} />
        <circle cx={centerX} cy={headCy} r={headRadius} fill={color} stroke={backgroundColor} strokeWidth={headStrokeWidth} />
      </svg>
    );
  },
};

export default asset;
