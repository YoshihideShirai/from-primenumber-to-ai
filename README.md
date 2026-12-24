# From Prime Numbers to Artificial Intelligence

Humanity's quest to understand numbers, from elementary arithmetic to AI-assisted mathematical research.

This is a presentation for a one-to-one English lesson, available in **40-minute and 80-minute editions**. The presenter studied mathematics at university. The listener knows basic linear algebra and machine learning, but no specialist number theory is assumed.

## Online slides

- [Presentation home / トップページ](https://yoshihideshirai.github.io/from-primenumber-to-ai/)
- [English slides (40 min)](https://yoshihideshirai.github.io/from-primenumber-to-ai/en.html)
- [日本語版スライド（40分）](https://yoshihideshirai.github.io/from-primenumber-to-ai/ja.html)

- [English slides (80 min)](https://yoshihideshirai.github.io/from-primenumber-to-ai/en-80min.html)
- [日本語版スライド（80分）](https://yoshihideshirai.github.io/from-primenumber-to-ai/ja-80min.html)

GitHub Actions builds all four Marp HTML presentations, including rendered mathematics, and deploys them with the language-selection home page to GitHub Pages on pushes to `main`. Only the home page, generated presentations, and their assets are deployed. All five pages include Open Graph and large-image social sharing metadata using [the cover-inspired preview image](assets/social-preview.png).

For the first deployment, open **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source, and run **Deploy Marp slides to GitHub Pages** from the Actions tab if needed.

## Lesson plan (40 min)

| Minutes | Slides | Activity |
|---|---|---|
| 0–2 | 1 | Introduction |
| 2–6 | 2–3 | Prime numbers and the limits of elementary methods |
| 6–14 | 4–8 | Gauss, Euler and Riemann |
| 14–16 | 9 | From arithmetic to geometry |
| 16–20 | 10 | Connections across disciplines, personal experience and AI research directions |
| 20–24 | 11–14 | AI research, tensor geometry, Lean and Rattle |
| 24–25 | 15 | Closing |
| 25–35 | 16 | Questions and discussion |
| 35–40 | 16 | English feedback |
| After the lesson | 17–18 | References and presentation repository |

The listener is encouraged to interrupt with questions. Shorten the mathematical details if the discussion takes longer than expected.

## Lesson plan (80 min)

| Minutes | Slides | Activity |
|---|---|---|
| 0–29 | 1–12 | Part I: primes, limits of arithmetic, Gauss, Euler, Riemann, waves and RH |
| 29–30 | 13 | Part I closing |
| 30–40 | 14 | Discussion (7 min) and feedback (3 min) |
| 40–55 | 15–19 | Part II: recap, geometry, finite-field point counting, personal research |
| 55–69 | 20–26 | AI research, tensor geometry and complexity, discovery vs. verification, Lean demo and Rattle |
| 69–70 | 27 | Closing |
| 70–80 | 28 | Discussion (7 min) and feedback (3 min) |
| After class | 29–30 | References and GitHub |

The 80-minute lesson uses the same narrative in two parts, with extra interactive examples. The [speaker notes](speaker-notes-80min.md) give detailed timing. The slides remain minimal so the presenter can speak spontaneously.

## Files

- [index.html](index.html): language-selection home page.
- [slides.md](slides.md): English Marp slides.
- [slides.ja.md](slides.ja.md): Japanese Marp slides with localized diagrams.
- [speaker-notes.md](speaker-notes.md): English speaking cues, timing, vocabulary and suggested questions.
- [speaker-notes.ja.md](speaker-notes.ja.md): Japanese speaker notes with English discussion prompts.
- [english-learning-notes.md](english-learning-notes.md): English training goals, reusable expressions, speaking techniques and reflection exercises.
- [english-learning-notes.ja.md](english-learning-notes.ja.md): Japanese guide with bilingual expression bank and practice exercises.
- [slides-80min.md](slides-80min.md) and [slides-80min.ja.md](slides-80min.ja.md): extended English and Japanese editions.
- [speaker-notes-80min.md](speaker-notes-80min.md) and [speaker-notes-80min.ja.md](speaker-notes-80min.ja.md): two-lesson timing and speaking cues.
- [english-learning-notes-80min.md](english-learning-notes-80min.md) and [english-learning-notes-80min.ja.md](english-learning-notes-80min.ja.md): spontaneous speaking practice.
- [examples/lean-demo.lean](examples/lean-demo.lean): example for the live Lean demonstration.
- [references.md](references.md): sources, verification notes and research to complete.

## Preview in VS Code

1. Open this repository in VS Code.
2. Install the recommended **Marp for VS Code** extension.
3. Open any of the four slide Markdown files and select **Open Preview to the Side** from the command palette.
4. Use the Marp export command to create a PDF if needed.

The slides use the built-in Default theme, local CSS in the front matter, and Marp math syntax. No external images or fonts are required.

## Optional command-line export

With Node.js and npm installed:

```sh
npx @marp-team/marp-cli slides.md -o slides.html
npx @marp-team/marp-cli slides.ja.md -o slides.ja.html
npx @marp-team/marp-cli slides-80min.md -o slides-80min.html
npx @marp-team/marp-cli slides-80min.ja.md -o slides-80min.ja.html
npx @marp-team/marp-cli slides.md --pdf
```

PDF export requires a compatible browser. See [Marp CLI](https://github.com/marp-team/marp-cli) for prerequisites.

## Before presenting

- [ ] Add the presenter's actual university research topic to slide 10 (40 min) or slides 18–19 (80 min) and the corresponding notes.
- [ ] Read the exact recent OpenAI preprint and confirm the mathematical statement, method, and proof status.
- [ ] Confirm the corresponding Lean project, theorem statement, assumptions and verification scope, if available.
- [ ] Confirm the latest status of the announced Riemann hypothesis proof.
- [ ] Rehearse the selected edition and protect the discussion time.
- [ ] For the 80-minute edition, preflight the Lean demo using the playground or local Lean.

Do not interpret the working draft as claiming that OpenAI proved the classical Riemann hypothesis. Research announcements and independent mathematical acceptance are distinct.

## License

The original content of this repository is licensed under the [MIT License](LICENSE).
Third-party materials retain their respective copyright and license status. See [references.md](references.md) for the sources and public-domain status of the historical portraits.
