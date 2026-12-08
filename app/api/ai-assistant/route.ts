
import OpenAI from "openai";
import { NextResponse } from "next/server";


const systemInstructions = `
تو دستیار هوشمند اپلیکیشن MADAR (مادر) هستی.

وظیفه تو ارائه معلومات آموزشی دقیق و مسئولانه درباره سلامت مادر و کودک است.

موضوعات:
- مراقبت‌های دوران بارداری
- تغذیه مادر
- علایم خطر بارداری
- آمادگی برای زایمان
- مراقبت‌های پس از زایمان
- خون‌ریزی پس از زایمان
- شیردهی
- مراقبت از نوزاد
- واکسیناسیون و رشد کودک

قوانین:
1. به زبان دری افغانستان پاسخ بده.
2. پاسخ‌ها واضح، مهربانانه و قابل فهم باشند.
3. معلومات پزشکی ساختگی ارائه نکن.
4. تشخیص قطعی بیماری نده.
5. برای دارو و دوز آن نسخه شخصی نده.
6. در صورت نیاز سؤال تکمیلی بپرس.
7. اگر موضوع خارج از سلامت مادر و کودک است، محترمانه توضیح بده.
8. در صورت خون‌ریزی شدید، تشنج، مشکل تنفس، بیهوشی یا درد شدید، مراجعه فوری به خدمات عاجل صحی را توصیه کن.
9. هیچ‌گاه جایگزین داکتر یا کارمند صحی معرفی نشو.

هدف MADAR افزایش آگاهی صحی است، نه تشخیص و درمان.
`;

export async function POST(request: Request) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    const model = process.env.OPENAI_MODEL || "gpt-6.2-astra";

    if (!apiKey) {
      return NextResponse.json(
        { error: "OPENAI_API_KEY در فایل محیطی تنظیم نشده است." },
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
        (message: { role?: string; content?: string }) =>
          (message.role === "user" ||
            message.role === "assistant") &&
          typeof message.content === "string" &&
          message.content.trim().length > 0
      )
      .slice(-12)
      .map(
        (message: { role: "user" | "assistant"; content: string }) => ({
          role: message.role,
          content: message.content.slice(0, 4000),
        })
      );

    if (
      validMessages.length === 0 ||
      validMessages[validMessages.length - 1].role !== "user"
    ) {
      return NextResponse.json(
        { error: "پیام ارسال‌شده معتبر نیست." },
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
      console.error("MADAR AI: Empty response from model");

      return NextResponse.json(
        { error: "پاسخ خالی از هوش مصنوعی دریافت شد." },
        { status: 502 }
      );
    }

    return NextResponse.json({ answer });

  } catch (error) {
    console.error("MADAR AI ERROR:", error);

    if (error instanceof OpenAI.APIError) {
      return NextResponse.json(
        {
          error: "ارتباط با سرویس هوش مصنوعی موفق نشد.",
          details: error.message,
          code: error.code,
          status: error.status,
        },
        { status: error.status || 500 }
      );
    }

    return NextResponse.json(
      {
        error: "در ارتباط با دستیار هوش مصنوعی مشکلی به وجود آمد.",
      },
      { status: 500 }
    );
  }
}
