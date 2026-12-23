# Featured project import

Imported on 23 December 2026 from the first four entries at
[Decofice Featured Projects](https://www.decofice.com/featuredproject), in source order.
The remaining preview entries and Uncafe record were retained.

| Project                                                                    | Size          | Scope                       | Architect credit | Gallery images |
| -------------------------------------------------------------------------- | ------------- | --------------------------- | ---------------- | -------------- |
| [Orchard House](https://www.decofice.com/projects/orchard-house)           | 10,000 sq.ft. | Design + Execution          | DADA Partners    | 25             |
| [House on the Hills](https://www.decofice.com/projects/house-on-the-hills) | 10,000 sq.ft. | Architecture + Construction | Arun Nalapat     | 16             |
| [Magnolias](https://www.decofice.com/projects/magnolias)                   | 10,000 sq.ft. | Design + Execution          | Rohit Kapoor     | 17             |
| [Courtyard House](https://www.decofice.com/projects/courtyard-house)       | 10,010 sq.ft. | Architecture + Construction | Rushi & Tattva   | 21             |

All 79 original gallery images were downloaded from the public image URLs on these project
pages. Local WebP versions are stored under `public/projects/<project-slug>/`, numbered in
the original gallery order. Images retain their proportions, are limited to 2400 pixels on
the longest edge, and were encoded at quality 88. The first image in each gallery is also
the corresponding cover on the source featured-project list.

The listing and detail pages use local `/projects/.../*.webp` paths. There are no remote image
dependencies for these four projects. Project descriptions summarize the published narratives;
size, category, type, scope and architect credits follow the source project pages. Architectural
drawings use `object-fit: contain` so their full contents remain visible in the gallery.
