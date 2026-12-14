export interface PortfolioImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  highlights: string[];
  featuredTech: string[];
  tech: string[];
  visualLabel?: string;
  image?: PortfolioImage;
  links?: { github?: string; demoVideo?: string; caseStudy?: string };
}
