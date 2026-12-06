# Stock photos for the picture slots

The photos are NOT in this public repo and must never be added to it. They are in the private repo `TFRS-Admin/dsg-library-sources`, branch `claude/project-thread-30gmq5`, folder `stock-photos/`:

- `files/` : 107 JPEGs (19 MB), already cropped to each slot's size, named exactly as in `MANIFEST.md` in this folder.
- `picks.json` : slot file name, which part it is for, Unsplash id, photographer, target size.
- `example-paths-map.json` : the 44 picture paths that open-source examples ask for (for example `/tokyo.jpg`) mapped to a file in `files/`.
- `CREDITS.md` : photographer credits (Unsplash licence).

How an app that shows the library should use them: when a part asks for a picture address listed in `example-paths-map.json`, serve the mapped file from the private copy; for the table in `MANIFEST.md`, serve `files/<slot name>`. Part code never changes. Keep the files in the private app build only.

Caveats from the picker: garment slots (rail) and the pendulum charm are ordinary photos, not cut-outs; texture paths are full photos (crop a tile); arc images should be resized under 400 KB.
