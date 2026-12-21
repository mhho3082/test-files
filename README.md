<div align="center">

# `test-files`

_Deterministic test asset generator_

<img src="./dist/pastel-blocks/512x512/pastel-blocks-512x512-1x.jpg" alt="Test image" width="256" height="256">

</div>

## Layout

- `src/assets/` — independent source files for each asset
- `scripts/generate.ts` — generator entrypoint
- `dist/` — generated files grouped by source file, then by input dimensions

## How it works

Each asset module exports a single React renderer component plus the formats, variants, and scales it supports.
For raster assets, `scale` only changes output size; the rendered layout stays based on the variant dimensions.
The generator owns output filenames.

- SVG assets render to raster outputs like `png` and `jpg`
- PDF assets render to `pdf`

## Usage

```bash
npm install
npm run generate
```

Then, the generated files will be at `dist/`.

## Current fixtures

- `grayscale-a4` — minimalist PDF with grayscale layout details
- `pastel-blocks` — off-white pastel image variants with a 4x4 grid of golden-ratio rectangles, six dithering swatches and a grayscale gradient strip on the bottom row, left-aligned title/meta text, a right-aligned outlined square with diagonals, center crosshair ring and square marker, and outer dotted border
- `default-avatar` — square grayscale avatar fixture with a top-left indicative title/meta text group

## Adding a new asset

Create a new file in `src/assets/` and export a default asset definition.
Declare the renderer kind, supported formats, and component.
