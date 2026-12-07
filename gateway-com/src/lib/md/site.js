// Single source of truth for site identity — used by the markdown
// registry (llms.txt, llms-full.txt, ai.txt, robots.txt, sitemap.xml),
// the prerendered head signals, and the Pages Functions.
// Never hardcode name / URL / description / contact in several places;
// edit here and every generated surface picks it up.
export const SITE = {
  name: "D'Vaughn House",
  url: "https://dvaughnhouse.com",
  description:
    "D'Vaughn House is an Independent AI Orchestrator and AI consultant based in Cincinnati, Ohio. He helps small businesses, independent operators, and small teams adopt AI in practical, measurable ways — starting with one real workflow and a result you can measure, not a platform overhaul.",
  shortDescription:
    "D'Vaughn House — Independent AI Orchestrator. Less bureaucracy. More breakthroughs.",
  person: "D'Vaughn House",
  jobTitle: "Independent AI Orchestrator",
  location: "Cincinnati, Ohio",
  contactEmail: "dvaughn@dvaughnhouse.com",
  // Public contact form lives on the homepage (/#contact).
  // Official Glenride company description (§6 of the Dec 6, 2026
  // vision & positioning doc) — full text; the About page headline
  // uses the one-sentence short form.
  glenride:
    "Glenride is developing intelligence infrastructure designed to transform fragmented information into structured, persistent, verifiable, and actionable knowledge.\n\nAt the center of this effort is SpinWave, a foundational platform that supports information preservation, retrieval, provenance, verification, and exchange. SpinWave provides the infrastructure for specialized intelligence frameworks and applications while supporting the licensing and distribution of intellectual works.\n\nIts Pearls framework establishes a methodology for collecting, evaluating, structuring, and monitoring information across complex systems. Pearls' first application, ShortageSignal, demonstrates this approach through pharmaceutical supply intelligence.\n\nAdditional capabilities, including Witness and blockchain integration, extend the platform's ability to establish cryptographic attestations, support cross-chain transactions, and facilitate trusted information exchange. Its existing licensing workflow supports conventional payments, document delivery, and contributor rewards, with cross-chain Stanza rewards demonstrated on testnet.\n\nGlenride's long-term vision is to build infrastructure for a more accessible and interconnected knowledge economy, where valuable information can be preserved, independently verified, discovered, licensed, and exchanged, creating opportunities for both individuals and institutions to benefit from the knowledge they produce and use.",
  // No social-profile links are published in the site's own copy, so
  // sameAs is intentionally empty — never invent one.
  sameAs: [],
  // Last content update shown in the site footer.
  contentUpdated: "2026-11-23",
};
