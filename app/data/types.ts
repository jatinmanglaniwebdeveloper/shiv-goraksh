export type Page = {
  n: number;
  top: string[];
  bottom: string[];
  img: string;
  caption?: string;
  title?: string;
  bottomLabel?: string;
};

export type Chalisa = {
  slug: string; // URL: /chalisa/<slug>
  title: string; // Hindi title
  titleEn: string;
  cover: string; // cover image (card + book invocation page)
  invocation: { head: string; img: string; verse: string[] };
  pages: Page[];
};
