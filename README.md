# From Prime Numbers to Artificial Intelligence

Humanity's quest to understand numbers, from elementary arithmetic to AI-assisted mathematical research.

This is an **initial working draft** for a 40-minute one-to-one English lesson. The presenter studied mathematics at university. The listener knows basic linear algebra and machine learning, but no specialist number theory is assumed.

## Online slides

- [Presentation home / トップページ](https://yoshihideshirai.github.io/from-primenumber-to-ai/)
- [English slides](https://yoshihideshirai.github.io/from-primenumber-to-ai/en.html)
- [日本語版スライド](https://yoshihideshirai.github.io/from-primenumber-to-ai/ja.html)

GitHub Actions builds both Marp HTML presentations, including rendered mathematics, and deploys them with the language-selection home page to GitHub Pages on pushes to `main`. Only the home page, generated presentations, and their assets are deployed. All three pages include Open Graph and large-image social sharing metadata using [the cover-inspired preview image](assets/social-preview.png).

For the first deployment, open **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source, and run **Deploy Marp slides to GitHub Pages** from the Actions tab if needed.

## Lesson plan

| Minutes | Slides | Activity |
|---|---|---|
| 0–2 | 1 | Introduction |
| 2–6 | 2–3 | Prime numbers and the limits of elementary methods |
| 6–14 | 4–8 | Gauss, Euler and Riemann |
| 14–16 | 9 | From arithmetic to geometry |
| 16–20 | 10–11 | Connections across disciplines and personal experience |
| 20–25 | 12–15 | AI research, Lean and Rattle |
| 25–35 | 16 | Questions and discussion |
| 35–40 | 16 | English feedback |
| After the lesson | 17–18 | References and presentation repository |

The listener is encouraged to interrupt with questions. Shorten the mathematical details if the discussion takes longer than expected.

## Files

- [index.html](index.html): language-selection home page.
- [slides.md](slides.md): English Marp slides.
- [slides.ja.md](slides.ja.md): Japanese Marp slides with localized diagrams.
- [speaker-notes.md](speaker-notes.md): English speaking cues, timing, vocabulary and suggested questions.
- [speaker-notes.ja.md](speaker-notes.ja.md): Japanese speaker notes with English discussion prompts.
- [english-learning-notes.md](english-learning-notes.md): English training goals, reusable expressions, speaking techniques and reflection exercises.
- [english-learning-notes.ja.md](english-learning-notes.ja.md): Japanese guide with bilingual expression bank and practice exercises.
- [references.md](references.md): sources, verification notes and research to complete.

## Preview in VS Code

1. Open this repository in VS Code.
2. Install the recommended **Marp for VS Code** extension.
3. Open `slides.md` or `slides.ja.md` and select **Open Preview to the Side** from the command palette.
4. Use the Marp export command to create a PDF if needed.

The slides use the built-in Default theme, local CSS in the front matter, and Marp math syntax. No external images or fonts are required.

## Optional command-line export

With Node.js and npm installed:

```sh
npx @marp-team/marp-cli slides.md -o slides.html
npx @marp-team/marp-cli slides.ja.md -o slides.ja.html
npx @marp-team/marp-cli slides.md --pdf
```

PDF export requires a compatible browser. See [Marp CLI](https://github.com/marp-team/marp-cli) for prerequisites.

## Before presenting

- [ ] Add the presenter's actual university research topic to slide 11 and its notes.
- [ ] Read the exact recent OpenAI preprint and confirm the mathematical statement, method, and proof status.
- [ ] Confirm the corresponding Lean project, theorem statement, assumptions and verification scope, if available.
- [ ] Confirm the latest status of the announced Riemann hypothesis proof.
- [ ] Rehearse and revise the 25-minute presentation.

Do not interpret the working draft as claiming that OpenAI proved the classical Riemann hypothesis. Research announcements and independent mathematical acceptance are distinct.

## License

The original content of this repository is licensed under the [MIT License](LICENSE).
Third-party materials retain their respective copyright and license status. See [references.md](references.md) for the sources and public-domain status of the historical portraits.
