import { createClient } from "contentful";

import { BlogItem } from "@/app/types";

const fetchBlogPost = async (slug: string): Promise<BlogItem> => {
  const queryOptions = {
    content_type: "blogPost",
    "fields.slug[match]": slug,
  };

  const queryResult = await client.getEntries(queryOptions);

  return queryResult.items[0] as unknown as BlogItem;
};

const client = createClient({
  space: process.env.SPACE_ID!,
  accessToken: process.env.ACCESS_TOKEN!,
});

export async function generateStaticParams() {
  const queryOptions = {
    content_type: "blogPost",
    select: "fields.slug",
  };

  const articles = await client.getEntries(queryOptions);

  return articles.items.map((article) => ({
    slug: article.fields.slug,
  }));
}

type BlogPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function BlogPage({ params }: BlogPageProps) {
  const { slug } = await params;

  const article = await fetchBlogPost(slug);
  const { title, publishDate, content } = article.fields;

  return (
    <main className="min-h-screen p-24 flex justify-center bg-gradient-to-b from-blue-100 to-pink-100 text-black">
      <div className="max-w-2xl">
        <h1 className="font-extrabold text-3xl mb-2">{title}</h1>
        <p className="mb-6 text-slate-400 ">
          Posted on{" "}
          {new Date(publishDate).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
        <div className="[&>p]:mb-8 [&>h2]:font-extrabold">
          <p>{content}</p>
        </div>
      </div>
    </main>
  );
}
