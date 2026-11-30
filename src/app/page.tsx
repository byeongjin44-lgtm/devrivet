import { Container } from "@/components/layout/Container";
import { JsonLd } from "@/components/JsonLd";
import Link from "next/link";
import { ToolCard } from "@/components/ToolCard";
import { blogPath, getAllPosts, getPostTool, type BlogPost } from "@/lib/blog";
import { pageMetadata } from "@/lib/page-metadata";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL, TOOLS, TOOL_GROUPS } from "@/lib/site-config";

export const metadata = pageMetadata({ title: SITE_TITLE, description: SITE_DESCRIPTION, path: "/" });

/** Newest guides, at most one per tool, so the homepage shows a spread of topics. */
function featuredGuides(limit = 5): BlogPost[] {
  const seen = new Set<string | undefined>();
  return getAllPosts()
    .filter((post) => {
      if (seen.has(post.relatedTool)) return false;
      seen.add(post.relatedTool);
      return true;
    })
    .slice(0, limit);
}

export default function Home() {
  const guides = featuredGuides();
  return (
    <Container className="flex flex-1 flex-col gap-10 py-12">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: SITE_NAME,
          url: SITE_URL,
          description: SITE_DESCRIPTION,
        }}
      />
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
          Free developer tools that run in your browser
        </h1>
        <p className="max-w-2xl text-zinc-600 dark:text-zinc-400">
          {SITE_NAME} has {TOOLS.length} fast, focused tools for everyday development work — formatting,
          encoding and decoding, hashing, testing and scheduling. No sign-up required, and your input is
          processed locally in your browser.
        </p>
      </div>
      {TOOL_GROUPS.map((group) => (
        <section key={group.category} className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
            {group.category}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {group.tools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>
      ))}
      {guides.length > 0 && (
        <section className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
            Latest guides
          </h2>
          <ul className="flex flex-col divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
            {guides.map((post) => {
              const tool = getPostTool(post);
              return (
                <li key={post.slug} className="p-4">
                  <h3 className="font-medium text-zinc-900 dark:text-zinc-50">
                    <Link href={blogPath(post.slug)} className="hover:underline">
                      {post.title}
                    </Link>
                  </h3>
                  {tool && <p className="mt-1 text-xs text-zinc-500">{tool.name}</p>}
                </li>
              );
            })}
          </ul>
          <Link href="/blog" className="text-sm font-medium text-zinc-900 underline dark:text-zinc-50">
            All guides →
          </Link>
        </section>
      )}
    </Container>
  );
}
