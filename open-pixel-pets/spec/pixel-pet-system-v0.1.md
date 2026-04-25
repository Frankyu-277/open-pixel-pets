# Pixel Pet System v0.1

## Goal

Build an open-source pet image system in the style of cute front-facing pixel animals.

The system must support:

- multiple species
- multiple breed presets
- multiple emotional states
- multiple body and coat colors
- multiple markings and spot patterns
- future extensibility into app avatars and editors

## Target visual style

- 24x24 logical grid
- clean white background
- centered single subject
- readable silhouette at thumbnail size
- strong dark outline
- warm, soft, toy-like palette
- minimal shading
- breed expressed through shape + markings, not text

## Species

### 1. Cat
- british
- orange-tabby
- future: ragdoll, siamese, calico, tuxedo, black cat

### 2. Dog
- shiba
- corgi
- future: poodle, golden, border collie, husky, dachshund

### 3. Rabbit
- lop
- dwarf
- future: angora, rex

### 4. Bird
- parrot
- duck
- future: cockatiel, budgie, chick

### 5. Hamster
- golden
- pudding
- future: silver fox, dwarf hamster

### 6. Fish
- goldfish
- clownfish
- future: betta, koi

### 7. Turtle
- slider
- star
- future: softshell, leopard tortoise

## State system

Every breed preset should support the same state API.

- `idle`
- `happy`
- `blink`
- `surprised`

Future:
- `sleepy`
- `angry`
- `proud`
- `run`
- `sit`

## Asset model

Each pixel pet is made of:

- outline
- base body fill
- secondary fill
- marking layer
- eye layer
- mouth layer
- optional accessory layer

## Parameters

### Required
- `species`
- `breed`
- `state`
- `primary`
- `secondary`
- `accent`

### Optional
- `pattern`
- `earType`
- `tailType`
- `wingType`
- `finType`
- `shellPattern`
- `accessory`

## Pattern rules

### Cat
- tabby stripe
- tuxedo bib
- face patch
- tail rings

### Dog
- muzzle patch
- eyebrow patch
- chest patch
- leg socks

### Rabbit
- ear tip contrast
- face blaze
- belly contrast

### Bird
- wing contrast
- cheek dot
- belly contrast

### Hamster
- cheek tone
- back stripe
- belly patch

### Fish
- stripe band
- tail tip contrast
- fin contrast

### Turtle
- shell segment pattern
- cheek dot
- underside contrast

## Open-source strategy

### Learn from
- `petto`: component structure and parameterization
- `uchinoko-maker`: pet-likeness and editability

### Build ourselves
- full species expansion
- reusable palette and pattern system
- SVG generation pipeline
- future PNG export pipeline

## Next milestones

### v0.1
- 7 species
- 2 breeds each
- 4 states each
- SVG generation

### v0.2
- 5+ breeds for cat and dog
- accessory layer
- palette editor

### v0.3
- web configurator
- PNG spritesheet export
- app integration SDK
