import { readFileSync } from "node:fs";
import type { AssetDefinition } from "../types.js";

const jetBrainsMonoRegular = readFileSync(
  new URL("../../assets/jetbrains-mono/static/JetBrainsMono-Regular.ttf", import.meta.url),
).toString("base64");
const jetBrainsMonoBold = readFileSync(
  new URL("../../assets/jetbrains-mono/static/JetBrainsMono-Bold.ttf", import.meta.url),
).toString("base64");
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
  name: "pastel-blocks",
  kind: "svg",
  formats: ["svg", "png", "jpg"],
  variants: [
    { suffix: "512x512", width: 512, height: 512 },
    { suffix: "1024x1024", width: 1024, height: 1024 },
    { suffix: "1600x1200", width: 1600, height: 1200 },
    { suffix: "1200x1600", width: 1200, height: 1600 },
    { suffix: "1920x1080", width: 1920, height: 1080 },
    { suffix: "1080x1920", width: 1080, height: 1920 },
    { suffix: "2560x1440", width: 2560, height: 1440 },
    { suffix: "1440x2560", width: 1440, height: 2560 },
  ],
  scales: [1, 2],
  component: ({ width, height, contentWidth, contentHeight, scale, variant, outputFormat }) => {
    const contentSize = Math.min(900, contentWidth, contentHeight);
    const contentLeft = Math.round((contentWidth - contentSize) / 2);
    const contentTop = Math.round((contentHeight - contentSize) / 2);
    const contentCenterX = contentLeft + contentSize / 2;
    const contentCenterY = contentTop + contentSize / 2;

    const backgroundColor = "#f7f4ee";
    const color = "#736a5d";

    const columns = 4;
    const rows = 4;
    const gap = Math.round(contentSize * 0.04);
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    const blockScale = 0.79;
    let blockHeight = Math.max(
      1,
      Math.floor(((contentSize - gap * (columns - 1)) / (columns * goldenRatio)) * blockScale),
    );
    let blockWidth = Math.round(blockHeight * goldenRatio);
    let gridWidth = blockWidth * columns + gap * (columns - 1);

    let gridHeight = blockHeight * rows + gap * (rows - 1);

    while (gridWidth > contentSize && blockHeight > 1) {
      blockHeight -= 1;
      blockWidth = Math.round(blockHeight * goldenRatio);
      gridWidth = blockWidth * columns + gap * (columns - 1);
      gridHeight = blockHeight * rows + gap * (rows - 1);
    }
    const xStart = Math.round(contentLeft + (contentSize - gridWidth) / 2);
    const yStart = Math.round(contentTop + (contentSize - gridHeight) / 2);
    const xPositions = Array.from(
      { length: columns },
      (_, index) => xStart + index * (blockWidth + gap),
    );
    const yPositions = Array.from(
      { length: rows },
      (_, index) => yStart + index * (blockHeight + gap),
    );

    const ditherPatterns = [
      {
        id: "dither-checkerboard-1",
        width: 2,
        height: 2,
        rects: [
          { x: 0, y: 0, width: 1, height: 1 },
          { x: 1, y: 1, width: 1, height: 1 },
        ],
      },
      {
        id: "dither-vertical-1",
        width: 2,
        height: 1,
        rects: [{ x: 0, y: 0, width: 1, height: 1 }],
      },
      {
        id: "dither-horizontal-1",
        width: 1,
        height: 2,
        rects: [{ x: 0, y: 0, width: 1, height: 1 }],
      },
      {
        id: "dither-checkerboard-2",
        width: 4,
        height: 4,
        rects: [
          { x: 0, y: 0, width: 2, height: 2 },
          { x: 2, y: 2, width: 2, height: 2 },
        ],
      },
      {
        id: "dither-vertical-2",
        width: 4,
        height: 2,
        rects: [{ x: 0, y: 0, width: 2, height: 2 }],
      },
      {
        id: "dither-horizontal-2",
        width: 2,
        height: 4,
        rects: [{ x: 0, y: 0, width: 2, height: 2 }],
      },
    ] as const;

    const swatchPatterns = ditherPatterns.map((pattern) => pattern.id);
    const swatchSize = gap;
    const swatchColumns = swatchPatterns.length;
    const swatchSpacing = (gridWidth - swatchSize * swatchColumns * 2) / (swatchColumns * 2 - 1);
    const swatchWidth = swatchSize * swatchColumns + swatchSpacing * (swatchColumns - 1);
    const gradientWidth = swatchWidth;
    const bottomRowWidth = swatchWidth + swatchSpacing + gradientWidth;
    const bottomRowX = contentLeft + (contentSize - bottomRowWidth) / 2;
    const bottomRowY = yStart + gridHeight + gap;
    const swatchXStart = bottomRowX;
    const swatchY = bottomRowY;
    const gradientX = swatchXStart + swatchWidth + swatchSpacing;

    const colors = [
      // First half: base16 default light
      // https://github.com/chriskempson/base16-default-schemes/blob/master/default-light.yaml
      "#f8f8f8", // ----
      "#e8e8e8", // ---
      "#d8d8d8", // --
      "#b8b8b8", // -
      "#585858", // +
      "#383838", // ++
      "#282828", // +++
      "#181818", // ++++
      // Second half: Gruvbox dark hard
      // https://github.com/dawikur/base16-gruvbox-scheme/blob/master/gruvbox-dark-hard.yaml
      "#fb4934", // red
      "#fe8019", // orange
      "#fabd2f", // yellow
      "#b8bb26", // green
      "#8ec07c", // aqua / cyan
      "#83a598", // blue
      "#d3869b", // purple
      "#d65d0e", // brown
    ] as const;

    const crosshairSize = Math.max(20, Math.round(contentSize * 0.032));
    const crosshairHalf = crosshairSize / 2;
    const borderStrokeWidth = 2;
    const borderSize = blockHeight / 2;
    const titleText = "Pastel Blocks";
    const metaText = `${variant.suffix} · ${outputFormat.toUpperCase()} · ${scale}x`;
    const titleFontSize = Math.max(20, Math.round(contentSize * 0.03));
    const metaFontSize = Math.max(12, Math.round(contentSize * 0.016));
    const titleY = yStart - Math.max(56, Math.round(contentSize * 0.082));
    const metaY = titleY + titleFontSize + Math.max(6, Math.round(contentSize * 0.01));
    const textGroupHeight = metaY + metaFontSize - titleY;
    const squareX = xStart + gridWidth - textGroupHeight - 1;
    const squareY = titleY - 1;

    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width}
        height={height}
        viewBox={`0 0 ${contentWidth} ${contentHeight}`}
        role="img"
        aria-label={`Pastel block composition in ${variant.suffix}`}
        shapeRendering="crispEdges"
      >
        <defs>
          <style>{jetBrainsMonoFontFaces}</style>
          {ditherPatterns.map((pattern) => (
            <pattern
              key={pattern.id}
              id={pattern.id}
              patternUnits="userSpaceOnUse"
              width={pattern.width}
              height={pattern.height}
            >
              {pattern.rects.map((rect, rectIndex) => (
                <rect
                  key={rectIndex}
                  x={rect.x}
                  y={rect.y}
                  width={rect.width}
                  height={rect.height}
                  fill="#ffffff"
                />
              ))}
            </pattern>
          ))}
          <linearGradient id="block-gradient" x1={gradientX} y1={0} x2={gradientX + gradientWidth} y2={0} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#000000" />
          </linearGradient>
        </defs>

        <rect width={contentWidth} height={contentHeight} fill={backgroundColor} />
        <rect
          x="1"
          y="1"
          width={Math.max(0, contentWidth - 2)}
          height={Math.max(0, contentHeight - 2)}
          fill="none"
          stroke={color}
          strokeWidth={borderStrokeWidth}
          strokeDasharray={`${borderSize} ${borderSize}`}
        />

        {swatchPatterns.map((pattern, index) => {
          const x = swatchXStart + index * (swatchSize + swatchSpacing);

          return (
            <g key={pattern}>
              <rect x={x} y={swatchY} width={swatchSize} height={swatchSize} fill="#000000" />
              <rect x={x} y={swatchY} width={swatchSize} height={swatchSize} fill={`url(#${pattern})`} />
            </g>
          );
        })}

        <rect x={gradientX} y={bottomRowY} width={gradientWidth} height={swatchSize} fill="url(#block-gradient)" />

        {yPositions.map((y, rowIndex) =>
          xPositions.map((x, columnIndex) => {
            const colorIndex = rowIndex * columns + columnIndex;

            return (
              <rect
                key={`${rowIndex}-${columnIndex}`}
                x={x}
                y={y}
                width={blockWidth}
                height={blockHeight}
                fill={colors[colorIndex]}
              />
            );
          }),
        )}

        <text
          x={xStart}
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
          x={xStart}
          y={metaY}
          fontFamily="JetBrains Mono, monospace"
          fontSize={metaFontSize}
          fontWeight={400}
          fill={color}
          dominantBaseline="text-before-edge"
        >
          {metaText}
        </text>

        <g stroke={color} strokeWidth="2" strokeLinecap="butt">
          <line
            x1={contentCenterX - crosshairHalf}
            y1={contentCenterY}
            x2={contentCenterX + crosshairHalf}
            y2={contentCenterY}
          />
          <line
            x1={contentCenterX}
            y1={contentCenterY - crosshairHalf}
            x2={contentCenterX}
            y2={contentCenterY + crosshairHalf}
          />
        </g>

        <g stroke={color} strokeWidth="2" strokeLinecap="butt">
          <rect x={squareX} y={squareY} width={textGroupHeight} height={textGroupHeight} fill="none" />
          <line
            x1={squareX}
            y1={squareY}
            x2={squareX + textGroupHeight}
            y2={squareY + textGroupHeight}
          />
          <line
            x1={squareX + textGroupHeight}
            y1={squareY}
            x2={squareX}
            y2={squareY + textGroupHeight}
          />
        </g>

        <rect
          x={contentCenterX - 2}
          y={contentCenterY - 2}
          width="4"
          height="4"
          fill={color}
        />
      </svg>
    );
  },
};

export default asset;
