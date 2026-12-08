// Homepage bio paragraphs, shared by the homepage (src/home.jsx) and
// the markdown registry (src/lib/md/registry.js). Pure module — the
// system names come from the central project module, as on the page.
import { bioSystemLabels } from "./projects.js";

export const BIO_PARAS = [
  "I spent 12 years in research operations, where documentation, data quality, and accountability matter. Now I build independently, held to the same standard. The machine proposes. The Human decides.",
  `Through Glenride, I build information infrastructure and practical AI systems, including ${bioSystemLabels().join(", ")}, so fragmented information becomes structured and verifiable knowledge.`,
  "Because good engineering too often feels sterile, and good media too often lacks rigor. I create where code, evidence, and story lock together.",
];
