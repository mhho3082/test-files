import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { renderToBuffer as renderPdfToBuffer } from '@react-pdf/renderer';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import type { AssetDefinition, AssetRenderContext, RasterVariant } from '../src/types.js';

const ROOT_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SRC_DIR = join(ROOT_DIR, 'src', 'assets');
const OUT_DIR = join(ROOT_DIR, 'dist');

const SCALE_SUFFIXES: Record<number, string> = {
  1: '-1x',
  2: '-2x',
};

function resolvePdfFilenameBase(asset: AssetDefinition, variant: RasterVariant, scale: number) {
  const scaleSuffix = resolveScaleSuffix(scale);
  const variantSuffix = asset.variants.length === 1 ? '' : `-${variant.suffix}`;
  const scalePart = asset.scales.length === 1 && scale === 1 ? '' : scaleSuffix;

  return `${asset.name}${variantSuffix}${scalePart}`;
}

function createAssetRenderContext(
  asset: AssetDefinition,
  variant: RasterVariant,
  scale: number,
  filenameBase: string,
  outputFormat: AssetRenderContext['outputFormat'],
): AssetRenderContext {
  const width = variant.width * scale;
  const height = variant.height * scale;

  return {
    name: asset.name,
    filenameBase,
    outputFormat,
    width,
    height,
    contentWidth: variant.width,
    contentHeight: variant.height,
    scale,
    variant,
  };
}

function resolveScaleSuffix(scale: number) {
  const scaleSuffix = SCALE_SUFFIXES[scale];

  if (!scaleSuffix) {
    throw new Error(`Unsupported raster scale ${scale}`);
  }

  return scaleSuffix;
}

async function main() {
  const assetFiles = await collectAssetFiles(SRC_DIR);
  const assets = await Promise.all(assetFiles.map(loadAssetDefinition));

  await rm(OUT_DIR, { recursive: true, force: true });
  await mkdir(OUT_DIR, { recursive: true });

  for (let index = 0; index < assets.length; index += 1) {
    const assetFile = assetFiles[index];
    const asset = assets[index];
    const outputDir = resolveOutputDir(assetFile);

    validateAsset(asset);

    if (asset.kind === 'pdf') {
      await renderPdfAsset(asset, outputDir);
      continue;
    }

    await renderRasterAsset(asset, outputDir);
  }
}

async function renderPdfAsset(asset: AssetDefinition, outputDir: string) {
  await mkdir(outputDir, { recursive: true });

  for (const variant of asset.variants) {
    for (const scale of asset.scales) {
      const filenameBase = resolvePdfFilenameBase(asset, variant, scale);
      const context = createAssetRenderContext(asset, variant, scale, filenameBase, 'pdf');
      const dimensionDir = join(outputDir, `${variant.width}x${variant.height}`);
      const outputPath = join(dimensionDir, `${filenameBase}.pdf`);

      await mkdir(dimensionDir, { recursive: true });

      const buffer = await renderPdfToBuffer(
        createElement(asset.component, context) as Parameters<typeof renderPdfToBuffer>[0],
      );
      await writeFile(outputPath, buffer);
      console.log(relative(ROOT_DIR, outputPath));
    }
  }
}

async function renderRasterAsset(asset: AssetDefinition, outputDir: string) {
  await mkdir(outputDir, { recursive: true });

  for (const variant of asset.variants) {
    for (const scale of asset.scales) {
      const scaleSuffix = resolveScaleSuffix(scale);
      const dimensionDir = join(outputDir, `${variant.width}x${variant.height}`);

      const filenameBase = `${asset.name}-${variant.suffix}${scaleSuffix}`;

      await mkdir(dimensionDir, { recursive: true });

      for (const format of asset.formats) {
        const context = createAssetRenderContext(asset, variant, scale, filenameBase, format);
        const outputPath = join(dimensionDir, `${filenameBase}.${format}`);
        const svg = renderToStaticMarkup(createElement(asset.component, context));

        if (format === 'svg') {
          await writeFile(outputPath, svg);
        } else if (format === 'png') {
          await writeFile(outputPath, Buffer.from(new Resvg(svg).render().asPng()));
        } else if (format === 'jpg') {
          await writeFile(
            outputPath,
            await sharp(new Resvg(svg).render().asPng())
              .jpeg({ quality: 92, mozjpeg: false, chromaSubsampling: '4:4:4' })
              .toBuffer(),
          );
        } else {
          throw new Error(`Raster asset ${asset.name} cannot render ${format}`);
        }

        console.log(relative(ROOT_DIR, outputPath));
      }
    }
  }
}

function validateAsset(asset: AssetDefinition) {
  if (!asset.name) {
    throw new Error('Asset definition is missing a name');
  }

  if (!asset.variants.length) {
    throw new Error(`Asset ${asset.name} must declare at least one variant`);
  }

  if (asset.kind === 'pdf') {
    if (asset.formats.some((format) => format !== 'pdf')) {
      throw new Error(`PDF asset ${asset.name} can only declare pdf output`);
    }
    return;
  }

  if (asset.formats.some((format) => format === 'pdf')) {
    throw new Error(`Raster asset ${asset.name} cannot declare pdf output`);
  }
}

function resolveOutputDir(sourceFilePath: string) {
  const relativeSourcePath = relative(SRC_DIR, sourceFilePath);
  const sourceFolder = relativeSourcePath.replace(/\.(ts|tsx)$/, '');

  return join(OUT_DIR, sourceFolder);
}

async function collectAssetFiles(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map(async (entry) => {
      const entryPath = join(dir, entry.name);
      if (entry.isDirectory()) {
        return collectAssetFiles(entryPath);
      }

      if (!entry.isFile()) {
        return [];
      }

      if (!/\.(ts|tsx)$/.test(entry.name)) {
        return [];
      }

      if (entry.name.endsWith('.d.ts')) {
        return [];
      }

      return [entryPath];
    }),
  );

  return nested.flat().sort();
}

async function loadAssetDefinition(filePath: string): Promise<AssetDefinition> {
  const module = await import(pathToFileURL(filePath).href);
  const asset = (module.default ?? module.asset) as AssetDefinition | undefined;

  if (!asset) {
    throw new Error(`No asset definition exported from ${filePath}`);
  }

  return asset;
}

await main();
