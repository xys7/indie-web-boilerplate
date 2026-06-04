import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";

type GenerateRequest = {
  input?: unknown;
};

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as GenerateRequest | null;
  const input = typeof body?.input === "string" ? body.input.trim() : "";

  if (!input) {
    return NextResponse.json({ error: "请输入有效内容。" }, { status: 400 });
  }

  // 后续接入真实 AI API 时，在这里读取服务端私有环境变量并请求模型。
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return NextResponse.json({
    result: `${siteConfig.workspace.mockResult}\n\n你的输入：${input}`,
  });
}
