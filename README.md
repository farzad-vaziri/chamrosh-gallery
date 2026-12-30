# Chamrosh Gallery

Website preview for Chamrosh Gallery (چمروش), an independent London gallery without a fixed address. It represents independent artists, initially from the Middle East and South Asia.

## Edit and build

Needs Node 22.18 or newer. There is nothing to install.

    npm run build    # writes the website to docs/
    npm run check    # checks every internal link and image

- `src/collection.ts`: gallery name, exhibitions, captions and image descriptions
- `src/site.ts`: page layouts and text
- `public/`: styles, script, fonts and images
- Colours: black and white first, indigo `#1E2B6F` as the house colour, saffron `#F0B13A` in small touches. Each exhibition has its own colour in `src/collection.ts`.
- `docs/`: the finished website. Don't edit it by hand; rebuild it.

GitHub Pages serves `docs/` from the `main` branch.

## Before launch

- The exhibition images are AI-generated studies and are labelled as such. Keep the labels.
- No real artists are listed yet. Add them only once an agreement is signed.
- `noindex` hides the site from search engines. Remove it at launch.
- The mark is temporary until the logo is chosen.
- No custom domain is connected.
