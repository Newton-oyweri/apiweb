import fs from "fs/promises";
import path from "path";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";

export default async function Home() {
  const markdown = await fs.readFile(
    path.join(process.cwd(), "app", "docs", "getting-started.md"),
    "utf8"
  );

  const { content } = await compileMDX({
    source: markdown,
    options: {
      mdxOptions: {
        rehypePlugins: [
          [
            rehypePrettyCode,
            {
              theme: "github-dark",
            },
          ],
        ],
      },
    },
  });

  return (
    <main className="prose mx-auto p-6">
      {content}
    </main>
  );
}