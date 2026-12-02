---
name: scientific-literature-verification
description: Verify scientific citations, DOIs, venue metadata, inspection depth, and claim-evidence traceability for 2D image segmentation research.
---
# Scientific Literature Verification

1. Separate three independent metadata dimensions for every paper/claim:
   - `source_type`: Primary research | Review article | Benchmark study | Conference paper | Preprint
   - `inspection_depth`: Metadata verified | Abstract reviewed | Full-text reviewed | Evidence extracted
   - `claim_status`: Empirically supported | Author-reported limitation | Interpretation | Hypothesis | Conflicting evidence | Insufficient evidence
2. Never fabricate DOIs, author lists, quartiles, metric numbers, or quotes.
3. Prefer reputable indexed journals (IEEE TPAMI, IJCV, Pattern Recognition, IEEE TIP, Medical Image Analysis, IEEE TMI, Artificial Intelligence Review, Nature Methods, ACM Computing Surveys). Conference papers (CVPR/ICCV/ECCV/NeurIPS/ICLR) complement but do not replace journal evidence.
4. Target at least 2 independent verified sources (including 1 reputable journal) before marking a problem as verified; otherwise mark it transparently as a candidate (`Insufficient evidence`).
