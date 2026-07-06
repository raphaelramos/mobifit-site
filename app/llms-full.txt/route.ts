import { NextResponse } from "next/server";
import { renderLlmsFullTxt, estimateMarkdownTokens } from "@/src/agent-markdown";
import { CONTENT_SIGNAL } from "@/src/site";

export async function GET() {
  const content = await renderLlmsFullTxt();

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Signal": CONTENT_SIGNAL,
      "X-Markdown-Tokens": estimateMarkdownTokens(content).toString(),
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
