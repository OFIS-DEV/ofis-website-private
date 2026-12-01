/*
 * Photography, all from Unsplash (free under the Unsplash License).
 * Two photographs only, each with one job: the Mauritshuis for where Orchestra is,
 * and a conductor's hand for what Orchestra does ("regie"). Every other page relies
 * on type and the line illustrations.
 * `ratio` is each photo's own width / height, so it is always shown whole.
 *
 * Served straight from Unsplash's image CDN for this local preview.
 * Before going live: download the chosen files into src/assets and swap `src()`
 * so the site does not depend on a third-party host.
 */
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
  // De Essentie, "Versnippering vervangen door regie": the hand that directs.
  baton: make("1766475554781-c76b4a5c704d", "Winston Chen", "IHb1waUfa3Q", 1.5, {
    nl: "De hand van een dirigent met dirigeerstok boven de partituur",
    en: "A conductor's hand with a baton above the score",
  }),
  hague: make(
    "1595236331808-ba8980fe0c2e",
    "Mark Boss",
    "jS_0YfVRQCc",
    1.5,
    {
      nl: "Het Mauritshuis aan de Hofvijver, met de Haagse skyline erachter",
      en: "The Mauritshuis on the Hofvijver, with The Hague skyline behind",
    },
    "Mauritshuis, Den Haag"
  ),
};
