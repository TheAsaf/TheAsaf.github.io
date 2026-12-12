# TheAsaf.github.io

Personal engineering portfolio of **Asaf Zini**: Physical Design, VLSI & Systems Engineering.
Bright editorial design in pure HTML5, CSS and vanilla JavaScript. No build step and no dependencies (Google Fonts is the only external request).

Live site: **https://theasaf.github.io**

---

## File tree

```
TheAsaf.github.io/
├── index.html                  # Page markup, SEO/OpenGraph tags, case-study templates
├── styles.css                  # All styling (light editorial theme, responsive)
├── script.js                   # Nav, filters, case-study modal, lightbox
├── .nojekyll                   # Tells GitHub Pages to serve files as-is
├── README.md
├── resume/
│   └── Asaf_Zini_Resume.tex    # Editable resume source
├── .github/
│   └── workflows/
│       └── deploy.yml          # Auto-deploys to GitHub Pages on every push to main
└── assets/
    ├── Asaf_Zini_Resume.pdf    # One-page resume (built from resume/)
    ├── og-image.png            # Link-preview image (1200×630), included
    └── images/                 # Real project screenshots (see section 2)
```

## 1. Resume

`assets/Asaf_Zini_Resume.pdf` is built from `resume/Asaf_Zini_Resume.tex` (LaTeX, A4, one page). To edit and rebuild:

```bash
cd resume
pdflatex -output-directory=../assets Asaf_Zini_Resume.tex
pdflatex -output-directory=../assets Asaf_Zini_Resume.tex   # second pass for links
rm ../assets/*.aux ../assets/*.log ../assets/*.out
```

Keep every number in sync with the case studies in `index.html`.

## 2. Project screenshots

These real images live in `assets/images/` and are referenced from the case-study `<template>` blocks in `index.html`. If an image is missing, the site shows a neat placeholder in its place.

| Project | File | Source |
|---|---|---|
| RISC-V SoC | `riscv-soc-layout.png` | li1–met5 render of the signoff GDS (`antenna-post-pass-2`, CI run 48514479645), rasterized with KLayout's Python API |
| | `riscv-soc-dma-waveform.png` | CPU/DMA overlap trace (repo) |
| | `riscv-soc-floorplan.png` | SRAM placement iteration (repo) |
| UART IP | `uart-tx-gds-klayout.png` | KLayout screenshot of `uart_tx.gds` |
| | `uart-tx-waveform.png` | Testbench VCD in a waveform viewer |
| | `uart-tx-tests-passed.png` | Self-checking testbench output |
| Radiomics | `radiomics-pet-ct-fusion.jpg` | PET overlaid on CT (Lung-PET-CT-Dx) |
| | `radiomics-lung-mask-montage.jpg` | Lung segmentation montage |
| | `radiomics-tumor-roi.jpg` | Tumour bounding-box ROI |
| FPGA | `fpga-basys3-stopwatch.jpg` | Stopwatch running on the Basys3 board |
| | `fpga-stopwatch-timing-summary.png` | Vivado timing summary (fpga-digital-design, lab 4) |
| | `fpga-ps2-waveform.png` | PS/2 interface simulation (lab 5) |

Card thumbnails (960 px wide) live in `assets/images/thumbs/`. To swap an image, keep the file name or edit the matching `<figure>` / `.card-media` in `index.html`.

## 3. Publish

```bash
# The repository must be named exactly TheAsaf.github.io
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/TheAsaf/TheAsaf.github.io.git
git push -u origin main
```

**One-time setting:** on GitHub, open the repo → **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

After that, every push to `main` redeploys automatically (watch it under the **Actions** tab). The site is live at https://theasaf.github.io within about a minute.

### Updating later

```bash
git add .
git commit -m "Update projects"
git push
```

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Things to edit

- **LinkedIn URL:** `linkedin.com/in/asaf-zini` (confirmed from your CV). It appears 3 times in `index.html`.
- **UART repo link:** search `data-config="uart-repo"` in `index.html` (2 places) and point it at the UART repository.
- **Deep links:** `https://theasaf.github.io/#project-riscv` opens a case study directly. The IDs are `riscv`, `uart`, `radiomics` and `fpga`, which is handy for linking a specific project in a job application.
