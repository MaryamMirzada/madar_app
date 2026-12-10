
import { NextResponse } from "next/server";
import { systemInstructions } from "@/lib/ai/system-instructions";

export const runtime = "nodejs";

export async function POST() {
  try {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "کلید OpenAI تنظیم نشده است." },
        { status: 500 }
      );
    }

    const response = await fetch(
      "https://api.openai.com/v1/realtime/client_secrets",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          expires_after: {
            anchor: "created_at",
            seconds: 600,
          },
          session: {
            type: "realtime",
            model: process.env.OPENAI_REALTIME_MODEL || "gpt-realtime-2.1",
            instructions: systemInstructions,
            output_modalities: ["audio"],
            audio: {
              input: {
                transcription: {
                  model: "gpt-4o-mini-transcribe",
                  language: "fa",
                },
                turn_detection: {
                  type: "server_vad",
                },
              },
              output: {
                voice: "marin",
              },
            },
          },
        }),
        cache: "no-store",
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("MADAR REALTIME ERROR:", data);

      return NextResponse.json(
        { error: "ساخت ارتباط صوتی موفق نشد." },
        { status: response.status }
      );
    }

    return NextResponse.json({
      client_secret: data.value,
      expires_at: data.expires_at,
    });

  } catch (error) {
    console.error("MADAR REALTIME ERROR:", error);

    return NextResponse.json(
      { error: "اتصال به دستیار صوتی برقرار نشد." },
      { status: 500 }
    );
  }
}
