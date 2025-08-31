export type BlogItem = {
  fields: {
    title: string;
    slug: string;
    content: string;
    publishDate: Date;
    featuredImage?: Asset;
    author?: string;
    tags?: string[];
    seoTitle?: string;
    seoDescription?: string;
  };
};

export type BlogItems = ReadonlyArray<BlogItem>;

export type BlogQueryResult = {
  items: BlogItems;
};
