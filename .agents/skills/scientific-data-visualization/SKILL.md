---
name: scientific-data-visualization
description: Design readable, focus-plus-context scientific visualizations (radial botanical maps, orthogonal trees, causal anatomy, filtered relationship graphs) without clutter.
---
# Scientific Data Visualization

1. Ground layout choices in visualization literature (Burch et al., IEEE TVCG 2011; Wang et al., Proteomics 2015; Nguyen et al., JVLC 2018): radial layouts offer compact overview and visual identity, while orthogonal trees support faster hierarchical scanning. Always provide both plus a mobile list view.
2. Progressive disclosure: show only top-level categories initially; expand branches on selection. Never render all nodes simultaneously.
3. Prevent label overlap, avoid encoding unverified importance via node size, support zoom/pan/reset/fullscreen/keyboard navigation, and respect `prefers-reduced-motion`.
