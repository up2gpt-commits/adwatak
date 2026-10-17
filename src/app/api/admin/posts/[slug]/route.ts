import { auth } from "@/auth";
import { NextRequest, NextResponse } from "next/server";
import * as fs from "fs/promises";
import * as path from "path";

// Regex to find the blogPosts array in a blog file
const BLOG_POSTS_REGEX = /const blogPosts: BlogPost\[\] = (\[[\s\S]*?\]);/;

async function readBlogFile(locale: string): Promise<{ filePath: string; content: string; posts: any[] }> {
  const filePath = locale
    ? `src/lib/blog-${locale}.ts`
    : "src/lib/blog.ts";
  const content = await fs.readFile(filePath, "utf-8");
  const match = content.match(BLOG_POSTS_REGEX);
  if (!match) throw new Error(`Could not parse ${filePath}`);
  const posts = eval(match[1]); // Safe: our own generated code
  return { filePath, content, posts };
}

async function writeBlogFile(filePath: string, content: string, posts: any[]) {
  const postsString = JSON.stringify(posts, null, 2)
    .replace(/"([^"]+)":/g, "$1:") // remove quotes from keys for TS style
    .replace(/\\n/g, "\\n")
    .replace(/\\"/g, '\\"');
  const newContent = content.replace(
    BLOG_POSTS_REGEX,
    `const blogPosts: BlogPost[] = ${postsString};`
  );
  await fs.writeFile(filePath, newContent, "utf-8");
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { slug } = await params;

  // Search across all locales
  for (const loc of ["", "en", "fr", "id", "tr"]) {
    try {
      const { posts } = await readBlogFile(loc);
      const post = posts.find((p: any) => p.slug === slug);
      if (post) return NextResponse.json(post);
    } catch (e) {
      continue;
    }
  }

  return NextResponse.json({ error: "Not found" }, { status: 404 });
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { slug } = await params;
  const body = await req.json();

  // Find which locale file this post is in
  for (const loc of ["", "en", "fr", "id", "tr"]) {
    try {
      const { filePath, content, posts } = await readBlogFile(loc);
      const idx = posts.findIndex((p: any) => p.slug === slug);
      if (idx !== -1) {
        // Update the post
        posts[idx] = { ...posts[idx], ...body };
        await writeBlogFile(filePath, content, posts);
        return NextResponse.json({ success: true, post: posts[idx] });
      }
    } catch (e) {
      continue;
    }
  }

  return NextResponse.json({ error: "Post not found in any locale" }, { status: 404 });
}