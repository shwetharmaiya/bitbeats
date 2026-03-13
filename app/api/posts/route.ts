import { NextRequest, NextResponse } from "next/server";
import { getSiteUrl } from "../../../lib/site";
import { isAdminRequest } from "../../../lib/auth";
import type { Post, PlatformOptions, PostType, SyndicationStatus } from "../../../lib/types";
import { addPost, createPostId, listPosts } from "../../../lib/postsStore";
import { isSubstackEmailConfigured, sendToSubstackEmailBridge } from "../../../lib/syndication/substack";

async function syndicate(post: Post): Promise<SyndicationStatus> {
  const status: SyndicationStatus = {};

  if (post.platformOptions.substack.enabled) {
    if (!isSubstackEmailConfigured()) {
      status.substack =
        "Substack enabled, but SMTP/Substack email is not configured.";
    } else {
      const to = process.env.SUBSTACK_SECRET_EMAIL as string;
      const from = process.env.SMTP_FROM as string;
      const subject = post.platformOptions.substack.titleOverride || post.title;
      const html = `
        <h1>${escapeHtml(post.title)}</h1>
        <pre style="white-space: pre-wrap; font-family: ui-sans-serif, system-ui;">${escapeHtml(
          post.body
        )}</pre>
        <p>Canonical: <a href="${post.canonicalUrl}">${post.canonicalUrl}</a></p>
      `;
      try {
        await sendToSubstackEmailBridge({ to, from, subject, html });
        status.substack = "Sent to Substack via email bridge.";
      } catch (e) {
        status.substack = "Failed to send to Substack (check SMTP settings).";
      }
    }
  }
  if (post.platformOptions.instagram.enabled) {
    status.instagram = post.platformOptions.instagram.videoUrl
      ? "Queued for Instagram video publish."
      : "Instagram enabled but video URL missing.";
  }
  if (post.platformOptions.twitter.enabled) {
    status.twitter = "Queued for Twitter/X post.";
  }

  return status;
}

function escapeHtml(input: string) {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(req: NextRequest) {
  if (!isAdminRequest()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { title, body: content, type, platformOptions } = body as {
    title: string;
    body: string;
    type: PostType;
    platformOptions: PlatformOptions;
  };

  const id = createPostId();
  const canonicalUrl = `${getSiteUrl()}/post/${id}`;

  const basePost: Post = {
    id,
    title,
    body: content,
    type,
    platformOptions,
    canonicalUrl,
    createdAt: new Date().toISOString(),
    syndicationStatus: {}
  };

  const syndicationStatus = await syndicate(basePost);
  const fullPost = { ...basePost, syndicationStatus };
  addPost(fullPost);

  return NextResponse.json(fullPost);
}

export async function GET() {
  return NextResponse.json(listPosts());
}

