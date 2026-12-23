# English learning notes

[日本語版](english-learning-notes.ja.md) | [English slides](https://yoshihideshirai.github.io/from-primenumber-to-ai/en.html) | [Speaker notes](speaker-notes.md)

## Purpose

This is a guide for a 40-minute one-to-one English lesson, not a presentation script. The presenter already knows the mathematics. The challenge is to communicate that knowledge in natural, spontaneous English to a listener familiar with basic machine learning and linear algebra but not necessarily number theory.

- Explain ideas in your own words instead of memorizing complete sentences.
- Adapt to the listener using definitions, examples, comparisons, and analogies.
- Answer unexpected questions, clarify misunderstandings, and ask follow-up questions.
- Distinguish assumptions, proven facts, reported claims, and personal opinions.
- Aim for clear communication first; select a few language issues to improve afterward.

## A flexible 40-minute lesson

The original lesson plan in the README is 25 minutes of explanation, 10 minutes of discussion and 5 minutes of feedback. For additional interaction, try the following alternative without changing the slides. Discussion can also occur throughout the explanation.

| Time | Focus |
|---|---|
| 0–2 min | Explain the learning goal and introduce the topic. |
| 2–10 min | Slides 2–8: primes, Gauss, Euler and Riemann. Use the graphs; skip technical details unless asked. |
| 10–15 min | Slides 9–10: geometry, connections across mathematics and your own experience. |
| 15–19 min | Slides 11–14: AI research, tensor geometry, Lean and Rattle. Prioritize the teacher's interests. |
| 19–20 min | Slide 15: closing summary |
| 20–35 min | Slide 16: interactive discussion. Return to any slide if useful. |
| 35–40 min | Slide 16: feedback and one short re-explanation. |
| After class | Slides 17–18: share references and the GitHub repository; record useful expressions. |

Try telling the teacher at the start:

> My main goal is to practice explaining complex ideas spontaneously in English. Please feel free to interrupt me and ask questions. If I get stuck, I'd like to try rephrasing the idea before you give me the exact word. At the end, I'd appreciate feedback on how clearly and naturally I explained things.

Ask the teacher to prioritize communication, note recurring language issues without interrupting every sentence, and offer immediate clarification when the meaning is unclear. Agree on two or three specific feedback priorities.

## Slide-by-slide training goals

Choose **one** speaking function for each slide. The phrase is a cue, not an obligatory line. The suggested question is for the teacher or self-practice; do not memorize an answer.

| Slide | Speaking function | Practice task | Starting phrase | Possible question |
|---|---|---|---|---|
| 1 | Introduce the topic | Connect your university studies to recent AI research. | I became interested in ... when ... | Why did you choose this topic? |
| 2 | Define and illustrate | Explain primes using 7, 8 and the number 1. | A prime number is ... / For example, ... | Why isn't 1 a prime number? |
| 3 | Explain a difficulty | Contrast elementary objects with difficult research questions. | The difficulty is that ... | Why are simple objects difficult to study? |
| 4 | Describe a graph | Compare the actual count and the approximation; at x = 100, 25 vs. about 21.7. | The solid line shows ... / In contrast, ... | Does the difference get smaller as x increases? |
| 5 | Explain an equality | Use 12, 2 and 3 to explain why the two sides are connected. | The left-hand side ... / This works because ... | Why does a product over primes represent all integers? |
| 6 | Use an analogy | Describe the staircase as a signal; only explain the Mellin transform if asked. | A useful way to think about it is ... | What does this have to do with waves? |
| 7 | Explain a reconstruction | Point to the smooth trend, oscillations and reconstructed curve in that order. | When we add these two contributions, ... | What happens if we use more zeros? |
| 8 | State a hypothesis and consequence | Distinguish the critical line from the conditional error bound. | If the hypothesis holds, ... | Would it tell us where the next prime is? |
| 9 | Simplify an abstraction | Use a line and plane as a familiar analogy; distinguish it from the research approaches. | Imagine that ... / The point of this example is ... | Why does treating primes as points help? |
| 10 | Classify and connect | Explain the diagram without implying a hierarchy of disciplines. | These approaches are connected through ... | Why does arithmetic lead to geometry? |
| 10 | Tell a personal story | Choose a real difficulty or memorable insight from your own studies. | What fascinated me was ... | What did you find most difficult at university? |
| 10 | Compare research directions | Compare the highlighted AI entries with your own research; distinguish shared interests from identical methods. | What fascinates me is that ... | How does this relate to your research? |
| 11 | Compare applications | Explain the geometric framework connecting matrix multiplication and number theory. | Both approaches use ... | Why does this matter for machine learning? |
| 12 | Qualify reported results | Distinguish reported claims, conditional implications and independent verification. | The authors report that ... / If confirmed, ... | Has the result been independently verified? |
| 13 | Describe a process | Explain the AI–Lean loop, including errors and human review. | First ... / If the check fails, ... | What exactly does Lean check? |
| 14 | Connect ideas to engineering | Explain the idea of verifying a specification before trusting software; technical details are optional. | This could be useful in my work because ... | What if the specification is wrong? |
| 15 | Summarize and close | Explain the connection between discovery and proof in your own words. | To sum up ... / Thank you for listening. | What is your main takeaway? |
| 16 | Discuss and respond | Invite a question, respond, and ask one follow-up. | That's an interesting point. / What do you think? | What roles should humans and AI play in research? |
| 17 | Offer sources and close | Offer a link or further reading; use after class if time is short. | If you'd like to read more, ... | Where can I read the original research? |
| 18 | Introduce your own project | Briefly explain the Markdown-to-GitHub-Pages workflow. | I put this presentation together using ... | How did you build the slides? |

## Reusable expression bank

Learn a few expressions from each category. Substitute your own information for the ellipses. It is better to master a small usable core than to memorize this entire bank.

### Opening and structuring

- Let me start with a simple example.
- The main question I'd like to explore is ...
- There are two points I want to make.
- Before we move on, let me clarify one thing.
- This brings us to the next idea.
- The key takeaway is ...

### Definitions and examples

- By X, I mean ...
- X refers to ...
- A simple example would be ...
- Take the number 12, for instance.
- In this particular case, ...

### Paraphrasing and simplifying

- In other words, ...
- To put it simply, ...
- What I mean is ...
- Think of it as ...
- Let me explain it without the technical terms.
- The details are technical, but the basic idea is ...
- It's not exactly the same, but the analogy helps.

### Comparison, causes and consequences

- The main difference is that ...
- Rather than looking at individual numbers, ...
- Unlike the first approach, ...
- This happens because ...
- That's why ...
- One consequence is that ...
- If this hypothesis holds, then ...
- This doesn't necessarily mean that ...

### Explaining graphs and diagrams

- The horizontal axis represents ...
- The vertical axis shows ...
- The solid line shows the actual count.
- The dashed curve represents the approximation.
- Notice how the gaps vary.
- At x = 100, the actual count is 25.
- The ratio approaches one as x increases.
- The vertical scales are different.
- Adding these two components gives an approximation to ...
- This diagram is schematic; it isn't an exact plot.

### Talking about equations and proofs

- The left-hand side is a sum over all positive integers.
- The right-hand side is a product over all primes.
- This identity holds when ...
- Let s be a complex number.
- The real part controls the scale of the term.
- The imaginary part is related to the frequency.
- This is a necessary condition, not a sufficient one.
- The numerical examples illustrate the idea, but they do not prove it.

### Describing history and experience

- At the time, mathematicians were trying to ...
- He changed the way people looked at the problem.
- According to his later recollection, ...
- I used to study ... at university.
- What drew me to this field was ...
- One thing I struggled with was ...
- Looking back, I find it interesting that ...

### Reporting research carefully

- The authors report that ...
- According to the preprint, ...
- The paper claims to prove ...
- If the claim is correct, it would imply ...
- I haven't verified the full proof myself.
- Independent review is still necessary.
- These are related research directions, but I don't know whether one follows from the other.
- A machine-checked proof depends on its formal statement and assumptions.

### Describing technical workflows

- The process starts with ...
- Then the system converts X into Y.
- If the check fails, the system can try again.
- The human reviewer checks whether ...
- The guarantee depends on ...
- This could have practical applications in ...

### Checking understanding and inviting questions

- Does that make sense so far?
- Would a concrete example help?
- Which part would you like me to explain in more detail?
- How does that compare with what you know about machine learning?
- What do you think about that?
- Feel free to stop me if anything is unclear.

### Clarifying questions and gaining time

- Could you say that again more slowly?
- Do you mean X, or are you asking about Y?
- If I understand your question correctly, ...
- That's an interesting question. Let me think for a moment.
- I'm not sure of the exact term in English, but ...
- Let me rephrase that.
- I don't know the answer yet, but my guess is ...

### Giving opinions and discussing disagreement

- From my perspective, ...
- I tend to think that ...
- I see your point, but ...
- That's a fair point. Another way to look at it is ...
- What makes you think that?
- Could you give me an example?
- I hadn't thought about it that way.
- So we seem to agree on X, but differ on Y.

### Feedback and closing

- How clear was my explanation?
- Which part was hardest to follow?
- How would you say that more naturally?
- Could you point out two or three expressions I can improve?
- Let me try explaining it again in my own words.
- Thanks, that was helpful.

## Speaking techniques

### 1. Start with the answer, then expand

Use **point → reason → example → conclusion**, rather than building a long sentence from the beginning.

- Point: “The Riemann hypothesis concerns zeros of the zeta function.”
- Reason: “Their positions affect the fluctuations in prime counting.”
- Example: point to the critical line and the error graph on slide 8.
- Conclusion: “So it would give us much better control over the error.”

These are illustrative cues, not lines to memorize. Try a different formulation each time.

### 2. Explain at three levels

| Level | Example: Fourier viewpoint |
|---|---|
| 1. Everyday words | “Think of the irregular staircase as a signal.” |
| 2. Technical intuition | “We can study its behavior using oscillatory components.” |
| 3. Mathematical detail (only if asked) | Point to the Mellin transform and the factor involving log x on slide 6. |

Start at level 1. Move to level 2 when the teacher understands it, and level 3 only when necessary. Do not confuse an analogy with a mathematical identity.

### 3. Describe a graph in four moves

1. **Orient:** What does each axis represent?
2. **Identify:** Which line, marker or region matters?
3. **Compare:** What is the trend, difference or notable example?
4. **Interpret:** What does this tell us, and what does it *not* tell us?

Practice with slide 4 (prime counts at x = 100) and slide 7 (trend plus oscillations). A relative approximation improving does not mean the absolute error is shrinking.

### 4. Use short sentences and explicit subjects

Avoid a long sentence containing the definition, history and conclusion together. Break the idea into two or three sentences. If you notice your sentence has become complicated, finish the current point and start again.

- Hard to follow: “Riemann, who used complex analysis and ...”
- Easier: “Riemann used complex analysis. He connected prime distributions with the zeros of a function.”

Use “the function,” “the zeros,” or “the approximation” when a pronoun could be ambiguous.

### 5. Recover when you cannot remember a word

Try the following order:

1. Define its function: “It's a number that ...”
2. Give an example: “For instance, 7 and 11 ...”
3. Describe a contrast: “Unlike an exact count, ...” (choose an accurate contrast for the topic).
4. Point to the diagram and describe what happens.
5. Ask for the English word only if you still cannot communicate the idea.

Practise explaining “conjecture,” “oscillation,” and “formal verification” without using those words. Do not worry about finding a perfect synonym immediately.

### 6. Handle unexpected questions

**Clarify → answer the core question → add a reason/example → check understanding.**

- If a question is unclear, confirm what the teacher is asking.
- If the answer is uncertain, say what you know and what you have not confirmed.
- If the question is outside the scope, acknowledge it and offer to look into it later.
- If you answered a different question, acknowledge that and return to the original one.

### 7. Keep mathematical claims precise

Choose the right tense or modal:

| Situation | Suitable wording |
|---|---|
| Established mathematical fact | “It follows from ...” / “The theorem states that ...” |
| Historical action | “Euler wrote the paper in 1737.” |
| Reported, unverified by you | “The authors report that ...” |
| Conditional conclusion | “If confirmed, this would imply ...” |
| Hypothesis under discussion | “Suppose that ...” / “Assuming RH holds, ...” |
| Personal interpretation | “My understanding is that ...” |
| Uncertainty | “I haven't checked that detail yet.” |

Avoid turning a report into an independently established fact. For mathematical caveats and exact assumptions, see [references.md](references.md) and the speaker notes.

### 8. Ask questions that produce a conversation

Instead of only asking “Do you understand?”, ask what the teacher notices or thinks. Give them time to answer and respond to something they actually say. You can ask:
- “What surprised you about this graph?”
- “Does this remind you of anything in machine learning?”
- “Do you think proof checking is enough to trust a result? Why?”

Then use their reply as the basis for the next question or explanation.

## Mathematical expressions in spoken English

The following are ways to say the notation aloud, not a pronunciation guide or a requirement to read every symbol. First explain what the equation means; read individual symbols only if they are useful.

| Notation | Spoken English |
|---|---|
| 12 = 2² × 3 | Twelve is equal to two squared times three. |
| x²; x³ | x squared / x cubed |
| xⁿ | x to the power of n |
| 1/x | One over x / the reciprocal of x |
| √x | The square root of x |
| x > 1; x ≥ 1 | x is greater than one / x is greater than or equal to one. |
| x → ∞ | As x tends to infinity |
| x/log x | x divided by the natural logarithm of x |
| π(x) | Pi of x, the number of primes less than or equal to x |
| ζ(s) | Zeta of s |
| Re(s) = 1/2 | The real part of s equals one half. |
| ∑ over n; ∏ over primes | The sum over n / the product over all primes |
| ∫₁^∞ | The integral from one to infinity |
| f(x) ~ g(x), x → ∞ | f of x is asymptotic to g of x as x tends to infinity. |
| → in an implication | Implies / If ... then ... |
| F₁ | F sub one, the field with one element (a formal or hypothetical object in this context) |
| ⊗ | Tensor product |
| ρ = β + iγ | Rho equals beta plus i gamma. |

**Precision tips:** say “less than or equal to” when including the endpoint; distinguish “approximately equal” from “equal”; distinguish a “zero” of a function from the number zero; and do not call an asymptotic equivalence an exact equality.

## Five phrases to practise until they feel natural

- The basic idea is ...
- What I mean is ...
- This works because ...
- If that's correct, then ...
- That's an interesting question. Let me think for a moment.

Substitute a different topic every time, such as primes, Fourier analysis, proof checking or an embedded software example.

## Preparation and practice drills

### Before the lesson (10–15 minutes)

1. Choose three core slides, for example 4, 8 and 10. Speak for 30–60 seconds per slide without reading a script.
2. Explain one concept at three levels (layperson, technically informed listener, specialist).
3. Choose five expressions from the bank, and try using each naturally once.
4. Practise a shortened version of the story. Do not prepare answers to every question.

### 3–2–1 fluency drill (6 minutes)

Explain the same familiar topic for 3 minutes, then 2 minutes, then 1 minute. Use keywords only and keep the same main idea. Change the wording each time; do not race through the first version. If the story becomes clearer and more concise, the drill is working. A good topic is “How Gauss and Riemann changed the way we study primes.”

### Surprise question drill

Choose a slide without preparing a script and ask for an unanticipated question. Try giving a short answer, an explanation and a follow-up question. You can use a teacher, a study partner, or an AI conversation partner. Sample questions appear in the slide-by-slide table, but use additional unseen questions too.

### After the lesson (5–10 minutes)

1. Write down two ideas that were difficult to express, without attempting to record every error.
2. Record two or three natural expressions suggested by the teacher.
3. Explain one of the difficult ideas again, using the teacher's feedback.
4. Reuse the improved expressions in a different topic at the next lesson.

## Feedback and self-assessment

Use a 1–5 scale: 1 = struggled, 3 = managed with some support, 5 = could do it comfortably and independently. This is a personal reflection tool, not a standardized proficiency score.

| Skill | Guiding question | Score (1–5) |
|---|---|---|
| Fluency | Could I keep speaking without reading prepared sentences? | |
| Clarity | Could the listener follow the main idea? | |
| Paraphrasing | Could I explain an idea differently when needed? | |
| Interaction | Did I listen, answer, clarify and ask follow-up questions? | |
| Accuracy | Did my English preserve the intended mathematical meaning? | |

### Reusable lesson log

- Date / topic:
- Expressions I used successfully:
- A question I did not expect:
- An idea I found hard to express:
- Teacher's suggested wording (two or three examples):
- My revised explanation (one or two sentences):
- One goal for the next lesson:

## Further reading for learning methods

- [Council of Europe: CEFR Companion Volume (2020)](https://rm.coe.int/cefr-companion-volume-with-new-descriptors-2020/16809ea0d4) — spoken production, interaction, turn-taking and mediation. Useful as a reference for selecting learning goals, not for assigning a CEFR level from this single lesson.
- [British Council TeachingEnglish: How can I give constructive feedback on speaking tasks?](https://www.teachingenglish.org.uk/community/magazine/how-can-i-give-constructive-feedback-speaking-tasks) — fluency-focused feedback and the 3–2–1 speaking activity.
- [British Council TeachingEnglish: Top tips for teaching speaking](https://www.teachingenglish.org.uk/comment/217632) — speaking skills and applying feedback to a repeated task.
