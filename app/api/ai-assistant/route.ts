
import OpenAI from "openai";
import { NextResponse } from "next/server";
import { systemInstructions } from "@/lib/ai/system-instructions";

// export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;

    const model = process.env.OPENAI_MODEL || "gpt-5-mini";

    if (!apiKey) {
      return NextResponse.json(
        { error: "کلید OpenAI تنظیم نشده است." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const messages = body.messages;

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "لطفاً یک سؤال معتبر ارسال کنید." },
        { status: 400 }
      );
    }

    const validMessages = messages
      .filter(
        (message: any) =>
          ["user", "assistant"].includes(message.role) &&
          typeof message.content === "string" &&
          message.content.trim().length > 0
      )
      .slice(-12)
      .map((message: any) => ({
        role: message.role,
        content: message.content.slice(0, 4000),
      }));

    if (
      validMessages.length === 0 ||
      validMessages[validMessages.length - 1].role !== "user"
    ) {
      return NextResponse.json(
        { error: "پیام معتبر نیست." },
        { status: 400 }
      );
    }

    const openai = new OpenAI({ apiKey });

    const response = await openai.responses.create({
      model,
      instructions: systemInstructions,
      input: validMessages,
      max_output_tokens: 1200,
    });

    const answer = response.output_text?.trim();

    if (!answer) {
      return NextResponse.json(
        { error: "پاسخی دریافت نشد." },
        { status: 502 }
      );
    }

    return NextResponse.json({ answer });

  } catch (error) {
    console.error("MADAR AI ERROR:", error);

    return NextResponse.json(
      { error: "در ارتباط با دستیار مشکلی به وجود آمد." },
      { status: 500 }
    );
  }
}
