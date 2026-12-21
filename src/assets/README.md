Put one independent source module per asset in this directory.

Each file exports a default asset definition with:

- a single React renderer component
- a renderer kind (`svg` or `pdf`)
- the supported output formats
- `variants` for SVG and PDF assets
- `scales` for SVG and PDF assets

For raster assets, `scale` only changes output size; the layout stays based on the variant dimensions.

SVG assets can also emit their source SVG alongside raster formats.

For PDF assets, the creation date and modification dates must be set so that the PDF generation remains deterministic.

The generator handles output filenames and paths, including per-asset and per-input-dimension output folders.
