# Portfolio design reference

## Brand

- Name: Vincent Verboven
- Role: Backend Software Developer
- Voice: clear, practical, focused on reliable systems, clean code, performance,
  and real-world solutions.
- Monogram: use the supplied `assets/logo-mark.svg`; use
  `assets/logo-mark-monochrome.svg` on the footer; use `assets/favicon.svg` as
  the site icon.

## Palette

| Name | Hex | Intended use |
| --- | --- | --- |
| Obsidian Ink | `#151311` | Main background |
| Velvet Curfew | `#4B262F` | Accent, buttons, highlights |
| Almond Hearth | `#EED3BA` | Main text, logo, highlights |
| Stone | `#C9B8A3` | Secondary text |

Use the dark palette by default. The light theme is an alternate accessible
presentation of the same brand colors.

## Typography

- Headings: bold Inter, uppercase/letter-spaced for the hero name.
- Body: regular Inter.
- Small labels: medium/bold Inter, uppercase with generous tracking.

## Page structure

1. **Header:** VV mark; Home, Projects, About, Contact; light/dark toggle; Get in
   touch action.
2. **Hero:** backend developer label; Vincent Verboven name; concise summary;
   View Projects and GitHub actions; large VV mark with restrained diagonal
   burgundy accents.
3. **About summary:** a short introduction beside four strengths: Clean Code,
   Scalable Systems, Problem Solving, and Modern Tech.
4. **Skills:** C# / .NET, Go, SQL, Docker, Kubernetes, Linux, Angular,
   TypeScript, Git, and Azure / Cloud.
5. **Featured projects:** three compact cards for Golem, Jump, and K10s, each
   with a short description and technology tags.
6. **Contact callout:** “Let’s build something great,” a message action, and
   social/contact links.
7. **Footer:** monochrome VV mark, name, and copyright.

The layout uses thin borders, subtle burgundy gradients, restrained card
surfaces, and responsive stacking on narrow screens.

## Personal links to configure

The wireframe does not specify the owner's GitHub URL, LinkedIn URL, or email
address. Replace the provider-root links and empty `mailto:` target in
`src/routes/index.tsx` and `src/routes/contact.tsx` before publishing.
