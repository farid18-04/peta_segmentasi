---
name: segmentation-problem-taxonomy
description: Structure 2D image segmentation problems into non-redundant, updateable taxonomies separating problems, triggers, causes, symptoms, consequences, and solutions.
---
# Segmentation Problem Taxonomy

1. Do not force triggers, causes, symptoms, or solution families into standalone problem nodes; assign each concept its scientific role (`problem`, `trigger`, `cause`, `symptom`, `consequence`, `solution_family`, `metric`, `benchmark`, `open_question`).
2. Model many-to-many typed relationships: `causes`, `may-contribute-to`, `manifests-as`, `exacerbates`, `associated-with`, `mitigated-by`, `evaluated-by`, `evidenced-by`.
3. Distinguish empirically supported causal edges from hypothesized edges visually and in data.
4. Keep IDs stable and reference existing taxonomy IDs (`TAKSO.N`, `TAKSO.S`) without duplicating them.
