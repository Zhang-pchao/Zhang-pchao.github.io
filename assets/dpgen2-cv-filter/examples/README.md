# DPGEN2 PLUMED-CV filtering example

This compact bundle accompanies the bilingual tutorial at
`/code/dpgen2-cv-filter`.

## Files

- `explore.cv-filter.fragment.json`: the relevant DPGEN2 exploration fragment.
- `template.plumed`: the 58-water Reactive Soft-Voronoi/OPES input adapted for
  the built-in Actions in PLUMED master. The original test loaded an external
  plugin; the CV definitions and PRINT stride are unchanged. Adapt atom
  selections for a new structure.
- `template.lammps`: the matching short LAMMPS exploration template.
- `selection_plot_data.csv`: 2001 aligned trajectory/CV/model-deviation rows,
  including trust, CV-eligibility, selected-frame, and region labels.
- `cv_selection.example.csv` and `cv_selection_summary.example.json`: audit
  artifacts emitted by the selector.
- `plot_cv_selection.py`: reproduces the three-stage tutorial figure from the
  compact CSV.

For a new run, install [official DPGEN2 master](https://github.com/deepmodeling/dpgen2/tree/master).
See the [upstream input reference](https://github.com/deepmodeling/dpgen2/blob/master/docs/input.md#plumed-cv-candidate-filtering).
The JSON is an exploration fragment, not a complete submission input.

## Provenance and scope

The data are from the one-GPU functional smoke test for
`Zhang-pchao/dpgen2:plumed-cv-filter`, integration run `153664`, code commit
`26f9c7608f3ed6642ca855cf22ed528463c2b394`. The test reused four committee
models and one model to drive a 20 ps trajectory. Of 2001 aligned
trajectory/model-deviation/COLVAR frames, 723 passed the `0.05 <= max_devi_f <
0.10 eV/A` trust gate, 192 entered the two target regions, and the 10 x 10 grid
selected 40 frames with equal 20-frame region quotas.

The final labeling step used a DeePMD teacher only to verify data plumbing. It
is not first-principles labeling, scientific convergence, or a production
active-learning result.

## Reproduce the figure

```bash
python plot_cv_selection.py
```

The script writes `water-autoionization-selection.png` to the parent
`assets/dpgen2-cv-filter/` directory used by the tutorial page.
