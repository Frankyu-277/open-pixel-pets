# Open Pixel Pets

`Open Pixel Pets` is a repo-ready starter for a cute multi-species pixel pet system.

The target style is inspired by the user's reference image:

- white background
- centered character
- cute front-facing pixel animal
- clear silhouette
- strong 1px-style outline
- simple but recognizable breed/pattern cues
- easy to scale into many species, breeds, states, and colorways

This module is designed for:

1. open-source publishing on GitHub
2. generating reusable pet avatar assets
3. powering future iOS/web/avatar editors

## What is included

- a multi-species asset plan
- a catalog of species, breeds, states, and palettes
- a zero-dependency Node generator
- generated SVG sample assets
- an HTML gallery preview

## Included species

- cat
- dog
- rabbit
- bird
- hamster
- fish
- turtle

## Included states

- idle
- happy
- blink
- surprised

## Included breed presets

- cat: british, orange-tabby
- dog: shiba, corgi
- rabbit: lop, dwarf
- bird: parrot, duck
- hamster: golden, pudding
- fish: goldfish, clownfish
- turtle: slider, star

## Design principles

- Do not render abstract geometry first and hope it feels like a pet.
- Start from recognizable species silhouettes.
- Put species readability before decoration.
- Put breed cues in markings, ear shapes, tails, and palette.
- Keep every state compatible with the same base body.

## File layout

```text
open-pixel-pets/
  LICENSE
  README.md
  package.json
  data/
    catalog.json
  dist/
    gallery.html
    sprites/
  scripts/
    generate-pixel-pets.mjs
  spec/
    pixel-pet-system-v0.1.md
```

## Generate assets

```bash
cd "/Users/boqita/Documents/New project/小宠罐罐/open-pixel-pets"
npm run generate
```

This writes:

- SVG sprites into `dist/sprites`
- a preview gallery into `dist/gallery.html`

## Generate larger PNG previews

```bash
cd "/Users/boqita/Documents/New project/小宠罐罐/open-pixel-pets"
npm run preview
```

This writes:

- larger PNG validation images into `dist/preview`
- a visual board into `dist/visual-check.html`

## One command for both

```bash
cd "/Users/boqita/Documents/New project/小宠罐罐/open-pixel-pets"
npm run build
```

## Share-ready examples

For browser upload and GitHub showcase, a small checked-in example set is also kept in:

- `examples/preview`
- `examples/visual-check.html`

## License

This starter is being prepared as open-source under the MIT License.

Note:
- This repo does not claim that external references such as `petto` or `uchinoko-maker` are open-source asset sources for direct reuse.
- Their value here is as product and system inspiration only.
