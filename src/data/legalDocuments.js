// Legal documents shown in the footer, grouped as on all Orchestra sites.
// The PDFs live in /public/docs and are only available in Dutch.
const groups = [
  {
    title: { nl: "Algemene voorwaarden", en: "General terms and conditions" },
    links: [
      {
        label: { nl: "Orchestra B.V. – Beleggingsdiensten", en: "Orchestra B.V. – Investment services" },
        src: "/docs/voorwaarden-orchestra-bv.pdf",
      },
      {
        label: { nl: "Orchestra Governance & Accounting B.V.", en: "Orchestra Governance & Accounting B.V." },
        src: "/docs/voorwaarden-orchestra-ga.pdf",
      },
      {
        label: { nl: "MyOrchestra B.V. – Platformdiensten", en: "MyOrchestra B.V. – Platform services" },
        src: "/docs/voorwaarden-myorchestra.pdf",
      },
    ],
  },
  {
    title: { nl: "Privacy en gegevensbescherming", en: "Privacy and data protection" },
    links: [
      {
        label: { nl: "Privacy- en cookieverklaring", en: "Privacy and cookie statement" },
        src: "/docs/privacy-cookieverklaring.pdf",
      },
      {
        label: { nl: "Verwerkersovereenkomst Orchestra Groep", en: "Data processing agreement Orchestra Group" },
        src: "/docs/verwerkersovereenkomst.pdf",
      },
      {
        label: { nl: "Overzicht subverwerkers", en: "Overview of sub-processors" },
        src: "/docs/subverwerkers.pdf",
      },
    ],
  },
  {
    title: null,
    links: [
      {
        label: { nl: "Duurzaamheidsverklaring", en: "Sustainability statement" },
        src: "/docs/duurzaamheid.pdf",
      },
      {
        label: { nl: "Beloningsbeleid", en: "Remuneration policy" },
        src: "/docs/beloningsbeleid.pdf",
      },
    ],
  },
];

export function getLegalGroups(language = "nl") {
  const lang = language === "en" ? "en" : "nl";
  return groups.map((group) => ({
    title: group.title ? group.title[lang] : null,
    links: group.links.map((link) => ({ label: link.label[lang], src: link.src })),
  }));
}
