# Portfolio UI guidelines

## Design direction

- Keep the site personal, clear, and compact. Let the research, projects, and photography provide the personality.
- Favor the original site's clean white background and cool slate colors. Use dark blue-gray for headings and muted blue for links; avoid tinted or cream backgrounds unless requested.
- Avoid generic AI or startup patterns: decorative slogans, repeated uppercase labels above headings, excessive cards, gradients, glows, and visual effects that don't serve the content.
- Use the existing serif headings and readable sans-serif body text as a starting point. Preserve a restrained academic feel without making it impersonal or overly formal.
- Prefer useful, specific language over generic marketing copy. Keep the photography and personal sections warm and authentic.

## Layout and navigation

- Match content width and horizontal padding across pages, including Photography. Keep layouts usable on mobile as well as desktop.
- Keep navigation visible at the top while scrolling, and ensure section links leave enough space for their headings below the sticky header.
- Reserve a stable scrollbar gutter so the header and content don't shift horizontally between long and short pages.
- Use whitespace to separate major sections. Do not add horizontal rules above major headings; retain subtle dividers between entries when useful.
- Keep the homepage scannable. Show a concise description of each experience or project, with technical details available through clearly labeled expandable controls.
- Show research and project dates below their field or category labels, consistently across sections. Use meaningful project labels such as “Computer Vision project” or “Big Data Systems project.”
- Order research entries by start date, newest first. For matching start dates, retain a deliberate order that highlights the most relevant work.

## Interaction and accessibility

- Provide visible keyboard focus and use semantic links, buttons, headings, and disclosure controls.
- The Email control copies the address and briefly confirms success. Its feedback must remain unobtrusive and must not move the page layout; show a useful message if copying fails.
- Respect reduced-motion preferences and avoid motion that distracts from content.
- Check the layout and interactions at desktop and mobile widths. Do not assume a visual change works without reviewing it in the browser when possible.

## Photography page

- Make photography a personal and enjoyable space to explore, while letting the actual photographs guide the design.
- Consider a visual journal, an expandable photo viewer, contact-sheet browsing, or an optional map as future ideas. Choose interactions based on the collection rather than adding effects for their own sake.
- Use the owner's photographs and accurate captions; don't present generated placeholder images as actual work.

## Content and maintenance

- Keep descriptions factual and specific to Rain's actual work; do not invent research claims, dates, or outcomes.
- The current homepage content lives in `src/pages/HomePage.jsx`; experience and project details are in `src/data/myExperience.json` and `src/data/myProjects.json`. `src/components/AboutMe.jsx` belongs to the previous design and is not used by the current homepage.
- Preserve the existing site and uncommitted work when making changes. Develop the redesign on `develop`; `preserve/current-design` records the earlier committed design.
