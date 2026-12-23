// The five industry pages: which exist, and what search engines are told about
// them. The pages' own words are in content.tsx. They are kept apart because
// the router loads this file with every page of the site.

export type Industry = {
  name: string;
  /** Meta tags from the agency's sheet. */
  title: string;
  description: string;
};

const INDUSTRIES = {
  saas: {
    name: "SaaS",
    title: "FP&A Software for SaaS Companies | AI Finance – NashOS",
    description:
      "NashOS provides AI-powered FP&A software for SaaS companies, enabling financial planning, forecasting, scenario analysis and finance automation.",
  },
  services: {
    name: "Services",
    title: "FP&A Software for Services | FP&A Software AI Tools - NashOS",
    description:
      "Streamline financial planning and forecasting with NashOS FP&A software for services companies. Automate finance workflows and improve financial visibility.",
  },
  consulting: {
    name: "Consulting",
    title: "FP&A Software for Consulting Firms | AI Finance - NashOS",
    description:
      "NashOS helps consulting firms automate FP&A, financial planning, forecasting and analysis with AI-powered tools built for professional services teams.",
  },
  manufacturing: {
    name: "Manufacturing",
    title: "FP&A Software for Manufacturing | FP&A Tools for Manufacturing",
    description:
      "Optimize financial planning and forecasting with NashOS FP&A software for manufacturing. Automate finance workflows, scenarios and financial analysis.",
  },
  hardware: {
    name: "Hardware",
    title: "FP&A Software for Hardware Companies – NashOS",
    description:
      "NashOS provides AI-powered FP&A software for hardware companies to streamline planning, forecasting, scenario analysis and financial decision-making.",
  },
} satisfies Record<string, Industry>;

export type IndustryKey = keyof typeof INDUSTRIES;

/**
 * Exact own keys only: a bare INDUSTRIES[key] would also find what every object
 * inherits, and /for/constructor would answer 200 instead of 404.
 */
export const isIndustry = (key: string): key is IndustryKey =>
  Object.prototype.hasOwnProperty.call(INDUSTRIES, key);

export const industry = (key: IndustryKey): Industry => INDUSTRIES[key];
