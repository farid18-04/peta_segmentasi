---
name: browser-regression-testing
description: Verify new Atlas modules and existing features across desktop and mobile viewports for zero JS errors, no overlapping labels, intact navigation, and passing unit/QA tests.
---
# Browser Regression Testing

1. Run static syntax checks (`node -c`) and referential integrity checks on all JS data modules.
2. Run existing QA regression suite (`node atlas/tanya/uji.cjs`) to ensure zero regressions.
3. Inspect rendered desktop and mobile views in a real browser (checking navigation, zoom/pan, drawer, lab sliders, dark mode, and existing Atlas pages) and issue an explicit verdict: `PASS`, `PASS_WITH_CONDITIONS`, or `FAIL`.
