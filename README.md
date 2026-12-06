<div align="center">
<img src="./public/favicon.svg" width="84" alt="qanh monogram">
<h1>qanh — Portfolio</h1>
<p>Architectural Visualizer · CGI · AI Film · Watercolor</p>

[![Deploy](https://github.com/byqanh/byqanh.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/byqanh/byqanh.github.io/actions/workflows/deploy.yml)
![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/hosted%20on-GitHub%20Pages-222?logo=githubpages)
[![License](https://img.shields.io/badge/code-MIT-2A9D8F)](LICENSE)

**[Visit the site → byqanh.github.io](https://byqanh.github.io)**
</div>

<p align="center">
  <a href="https://byqanh.github.io"><img src="./public/og.jpg" width="760" alt="Portfolio preview"></a>
</p>

## About

Portfolio for **Quoc Anh Phan** (Da Nang, Vietnam): architectural CGI stills produced for the Japanese market since 2022, AI architectural films (Still-to-Film), and original watercolor and ink works.

## Stack

- [Astro](https://astro.build) static site with `sharp` image optimization (WebP)
- Custom WebGL1 refractive hero shader (`src/components/HeroLens.astro`) with CSS fallback and `prefers-reduced-motion` support
- Compressed H.264 films (`public/media/`) + printable/downloadable CV PDF (`public/cv/Quoc-Anh-Phan-CV.pdf`)
- Deployed to GitHub Pages via GitHub Actions on push to `main`

## Structure

```text
src/
  components/
    HeroLens.astro      # WebGL refractive hero + rotating taglines
    Footer.astro        # #000 -> #fff transition footer + live UTC+7 Da Nang clock
  data/
    site.ts             # profile, bio, experience, teaching, awards, software
    cgi.ts              # 10 curated CGI renders + Lighting/Vibe/Focus notes
    films.ts            # AI architectural film samples + services
    art.ts              # 4 watercolors + 2 ink sketches
  layouts/Base.astro    # fixed header, mobile overlay, custom cursor, shared scripts
  pages/
    index.astro         # flagship landing flow
    cgi.astro           # full 10-render archive with Exterior/Interior filter
    project/[slug].astro# individual CGI case-study pages
    cv.astro            # printable CV template
  styles/global.css
```

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## License

Code is MIT. Renders, films, paintings and written content © Quoc Anh Phan, all rights reserved. AI-generated films are labeled as such.

## Contact

[byqanh.onward@gmail.com](https://mail.google.com/mail/?view=cm&to=byqanh.onward@gmail.com) · [Upwork](https://www.upwork.com/freelancers/~01e919b5f4b712004f)
