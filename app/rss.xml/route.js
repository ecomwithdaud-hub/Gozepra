import { blogPosts } from "@/lib/blog";
import { siteMeta } from "@/lib/site";

export async function GET() {
  const items = blogPosts
    .map(
      (post) => `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${siteMeta.url}/blog/${post.slug}</link>
      <guid>${siteMeta.url}/blog/${post.slug}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description><![CDATA[${post.description}]]></description>
    </item>`
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>Zepra Tech Blog</title>
    <link>${siteMeta.url}/blog</link>
    <description>Plain-English guides, checklists, and memes on websites, AI automation, schools, and real estate.</description>
    ${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
