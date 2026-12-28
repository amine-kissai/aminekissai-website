export type Section = {
  title: string;
  text?: string[];
  steps?: [string, string][];
  table?: { head: string[]; rows: string[][] };
  image?: { src: string; width: number; height: number; alt: string };
  /** Paragraphs shown after the steps or the table. */
  after?: string[];
};

export type Article = {
  title: string;
  description: string;
  /** Where and when, shown above the title. */
  context: string;
  intro: string;
  tools: string;
  alt: string;
  /** Replaces the usual caption under the picture. */
  caption?: string;
  /** Played at the top instead of the picture, which becomes its first frame. */
  video?: string;
  sections: Section[];
  /** The public article on reply.com or the code on GitHub, if there is one. */
  reply?: { label: string; url: string };
  /** A LinkedIn post about the project. */
  post?: { label: string; url: string };
};
