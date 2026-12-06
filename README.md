# GeoQuest: Planet Earth — Grade 7 Geography Quiz

An interactive **Grade 7 Geography Quiz in English** featuring a Day & Night Earth space video cover, gentle generative cosmic background music, 20 illustrated geography questions, instant scientific field notes, and a printable Explorer Certificate.

Интерактивный **квиз по географии на английском языке для 7 класса** с видео планеты Земля из космоса (день и ночь) на титульном листе, лёгкой космической музыкой, 20 иллюстрированными вопросами, пояснениями и именным сертификатом исследователя.

---

## Bilingual Questions & Answer Key (PDF) / Вопросы и ответы (PDF)

A standalone bilingual document containing all **20 questions, answer choices, highlighted correct answers, and scientific explanations in both English and Russian** is included in the repository:

- [`docs/GeoQuest_Grade7_Questions_Answers_EN_RU.pdf`](docs/GeoQuest_Grade7_Questions_Answers_EN_RU.pdf)

You can also download this PDF directly from the **Results** screen inside the web application.

---

## Features / Возможности

- **Day & Night Earth Space Cover**: Bundled H.264 Earth-from-space Day & Night video streams with an orbital feed switcher and an animated Canvas fallback.
- **Ambient Intro Soundtrack**: Light, generative Web Audio API cosmic soundtrack on the title screen with one-click mute/play controls.
- **20 Grade 7 Geography Questions**: Covers 5 curriculum domains:
  1. *Planet Earth & Maps* (Day & Night Terminator, Four Hemispheres, International Date Line, Map Scale Math)
  2. *Landforms & Tectonics* (Himalayas Collision, Pacific Ring of Fire, Andes Mountain Chain)
  3. *Oceans & Rivers* (Mariana Trench, Amazon River, Great Barrier Reef, Gulf Stream, Dead Sea)
  4. *Climate & Biomes* (Earth's 23.5° Axial Tilt & Seasons, Rain Shadow Effect, Sahara & Antarctica Deserts, Aurora Borealis, Taiga)
  5. *World Regions & Culture* (Transcontinental Istanbul, Indonesia's 17,000+ Islands, 1959 Antarctic Treaty)
- **Visual Learning**: 13 bespoke educational SVG diagrams + 7 real-world nature photographs + instant *Explorer Field Notes* after every answer.
- **Study & Review Modes**: Relaxed or Timed modes, keyboard shortcuts (`A–D` / `1–4`, `Enter`), *Practice Missed Only* retry mode, question shuffling, and a printable Explorer Certificate.

---

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** + `vite-plugin-singlefile`
- **Tailwind CSS v4**
- **Lucide Icons** + **Web Audio API**

---

## Local Development / Локальный запуск

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production (outputs dist/index.html)
npx tsc --noEmit && npm run build
```

---

## Publish to GitHub & GitHub Pages / Публикация на GitHub

This repository includes a preconfigured GitHub Actions workflow at `.github/workflows/deploy.yml` and a `.gitignore` file.

1. Create a new repository on GitHub (e.g., `geoquest-grade7-quiz`).
2. Push this project to the `main` branch:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial commit: GeoQuest Grade 7 Geography Quiz"
   git remote add origin https://github.com/<YOUR_USERNAME>/<YOUR_REPO>.git
   git push -u origin main
   ```
3. In your GitHub repository, open **Settings → Pages**.
4. Under **Build and deployment → Source**, select **GitHub Actions**.
5. The workflow will automatically build and publish the live quiz to `https://<YOUR_USERNAME>.github.io/<YOUR_REPO>/`.
