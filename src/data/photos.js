/*
 * Photography, all from Unsplash (free under the Unsplash License).
 * Three photographs, each with one job: all of The Hague. Two show people in the city,
 * one the skyline. Every other page
 * relies on type and the line illustrations.
 * `ratio` is each photo's own width / height, so it is always shown whole.
 *
 * Served straight from Unsplash's image CDN for this local preview.
 * Before going live: download the chosen files into src/assets and swap `src()`
 * so the site does not depend on a third-party host.
 */
import rowersImg from "../assets/images/photos/rowers.jpg";
import pierImg from "../assets/images/photos/pier.jpg";
import lighthouseImg from "../assets/images/photos/lighthouse.jpg";
import pelicansImg from "../assets/images/photos/pelicans.jpg";
import blocksImg from "../assets/images/photos/blocks.jpg";

// A photo kept in the repo (already graded). Same shape as the Unsplash ones.
const local = (url, ratio, alt) => ({ ratio, alt, place: null, src: () => url });

const make = (id, by, page, ratio, alt, place = null) => ({
  id,
  by,
  page: `https://unsplash.com/photos/${page}`,
  ratio,
  place,
  alt,
  src: (w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=max&q=78&w=${w}`,
});

export const photos = {
  // De Essentie, beside "Beheerst, niet alleen beheerd": separate parcels of Dutch
  // polder held together by one waterway. Many parts, one overview.
  polder: make(
    "1655653362715-83735a76c6aa",
    "Stan Versluis",
    "uPW_FisAgkI",
    1.78,
    {
      nl: "Hollandse polder van boven: losse percelen, verbonden door water, met een molen in het midden",
      en: "Dutch polder from above: separate parcels joined by water, with a windmill at the centre",
    },
    "Nederland"
  ),
  // Home, beside the closing invitation and our address.
  hague: make(
    "1721643365334-9397c6896b6a",
    "Alireza Parpaei",
    "C05ECQrdIkk",
    0.667,
    {
      nl: "De torens van het Binnenhof met de Haagse skyline erachter",
      en: "The spires of the Binnenhof with The Hague skyline behind",
    },
    "Den Haag"
  ),
  // Ian's own selection, graded as one set (muted colour, midnight shadows, warm highlights).
  // Home hero, blended into the midnight ground: one crew, one direction.
  rowers: local(rowersImg, 0.667, {
    nl: "Een roeiploeg van boven gezien, in één ritme",
    en: "A rowing crew seen from above, pulling in one rhythm",
  }),
  // Home, beside the 'meubelboulevard' argument: many loose blocks, one clear path through them.
  pier: local(pierImg, 1.779, {
    nl: "Het havenhoofd van Scheveningen van boven: een pad tussen losse betonblokken",
    en: "The Scheveningen pier from above: one path between loose concrete blocks",
  }),
  // Uw Private Office, beside the closing "Zorgeloze transitie" invitation: a calm crossing.
  lighthouse: local(lighthouseImg, 1.5, {
    nl: "De vuurtoren op het havenhoofd van Scheveningen bij zonsondergang, met drie suppers op zee",
    en: "The lighthouse on the Scheveningen pier at sunset, with three paddleboarders at sea",
  }),
  // Over Ons, beside the story of the team: moving in formation.
  pelicans: local(pelicansImg, 1.5, {
    nl: "Vier pelikanen vliegen in formatie boven rotsen en zee",
    en: "Four pelicans flying in formation above rocks and sea",
  }),
  // Not placed yet.
  blocks: local(blocksImg, 1.5, {
    nl: "Betonblokken en de vuurtoren van het Scheveningse havenhoofd",
    en: "Concrete blocks and the lighthouse of the Scheveningen pier",
  }),
};
