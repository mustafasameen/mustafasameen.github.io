export interface Publication {
  slug: string;
  metadata: {
    title: string;
    authors: string;
    venue: string; // Preprint or conference name
    pdfUrl?: string; // paper page: publisher, arXiv, or a hosted PDF
    doi?: string; // bare DOI, e.g. 10.1145/3849726.3856090
    codeUrl?: string;
    projectUrl?: string;
    coFirstAuthors?: string;
    year?: string;
    order?: string; // rank within a year; lower shows first
    image?: string; // teaser figure shown in "Selected publications"
    summary?: string; // one-line description shown next to the figure
    featured?: string;
    featuredOrder?: string; // rank in Selected publications on the home page
  };
  content: string;
}
