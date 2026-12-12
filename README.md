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
├── .github/
│   └── workflows/
│       └── deploy.yml          # Auto-deploys to GitHub Pages on every push to main
└── assets/
    ├── Asaf_Zini_Resume.pdf    # ← ADD THIS (resume download button)
    ├── og-image.png            # Link-preview image (1200×630), included
    └── images/                 # ← ADD project screenshots here
```

## 1. Add your resume

Copy your resume to:

```
assets/Asaf_Zini_Resume.pdf
```

The file name is case-sensitive on GitHub Pages and must match exactly.

## 2. Add project screenshots

Put these files in `assets/images/`. Any image that's missing shows a neat
"image coming soon" placeholder, so you can add them one at a time.

| Project | File name | Suggested content |
|---|---|---|
| RISC-V SoC | `riscv-soc-gds.png` | Final GDSII in KLayout |
| | `riscv-soc-block-diagram.png` | SoC block diagram |
| | `riscv-soc-waveform.png` | Verilator / GTKWave waveform |
| UART IP | `uart-gds.png` | GDSII layout in KLayout |
| | `uart-waveform.png` | TX waveform in GTKWave |
| | `uart-timing-report.png` | STA summary at 10 MHz (WNS +78.59 ns, 0 setup and 0 hold violations) |
| Radiomics | `radiomics-pipeline.png` | Pipeline architecture diagram |
| | `radiomics-segmentation.png` | Segmentation overlay on a CT slice |
| FPGA | `fpga-timing-summary.png` | Vivado timing summary (0 failing endpoints) |
| | `fpga-schematic.png` | Vivado elaborated schematic |
| | `fpga-basys3.jpg` | Photo of the design running on the board |

Tips: use a 16:10 aspect ratio, about 1600 px wide. Export layouts on a white or light
background to match the site and compress PNGs (e.g. with [squoosh.app](https://squoosh.app)) so each stays under about 400 KB.

To change a file name or caption, edit the matching `<template id="tpl-…">` block near the bottom of `index.html`.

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

- **LinkedIn URL:** search `linkedin.com/in/` in `index.html` (it appears 3 times, including the JSON-LD block) and set your real profile URL.
- **UART repo link:** search `data-config="uart-repo"` in `index.html` (2 places) and point it at the UART repository.
- **Deep links:** `https://theasaf.github.io/#project-riscv` opens a case study directly. The IDs are `riscv`, `uart`, `radiomics` and `fpga`, which is handy for linking a specific project in a job application.
