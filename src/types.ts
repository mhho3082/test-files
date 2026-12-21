import type { ComponentType } from 'react';

export type OutputFormat = 'svg' | 'png' | 'jpg' | 'pdf';

export type AssetKind = 'svg' | 'pdf';

export type RasterVariant = {
  suffix: string;
  width: number;
  height: number;
};

export type AssetRenderContext = {
  name: string;
  filenameBase: string;
  outputFormat: OutputFormat;
  width: number;
  height: number;
  contentWidth: number;
  contentHeight: number;
  scale: number;
  variant: RasterVariant;
};

export type AssetDefinition = {
  name: string;
  kind: AssetKind;
  formats: readonly OutputFormat[];
  component: ComponentType<AssetRenderContext>;
  variants: readonly RasterVariant[];
  scales: readonly number[];
};

