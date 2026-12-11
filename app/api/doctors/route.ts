
import { NextRequest, NextResponse } from "next/server";

const GOOGLE_PLACES_URL =
    "https://places.googleapis.com/v1/places:searchText";

const SPECIALTY_QUERIES: Record<string, string[]> = {
    gynecologist: [
        "Gynecologist",
        "Obstetrician gynecologist",
        "Women's health clinic",
    ],
    pediatrician: [
        "Pediatrician",
        "Children's doctor",
        "Child health clinic",
    ],
    maternity: [
        "Maternity hospital",
        "Maternity clinic",
        "Obstetrics hospital",
    ],
    general: [
        "General physician",
        "General practitioner",
        "Medical clinic",
    ],
    healthCenter: [
        "Health center",
        "Medical center",
        "Community health clinic",
    ],
};

type GooglePlace = {
    id?: string;
    displayName?: {
        text?: string;
    };
    formattedAddress?: string;
    nationalPhoneNumber?: string;
    websiteUri?: string;
    googleMapsUri?: string;
    rating?: number;
    userRatingCount?: number;
    types?: string[];
    primaryTypeDisplayName?: {
        text?: string;
    };
};

type GooglePlacesResponse = {
    places?: GooglePlace[];
    error?: {
        message?: string;
        status?: string;
    };
};

function cleanText(value: unknown, maxLength = 120): string {
    if (typeof value !== "string") return "";

    return value
        .trim()
        .replace(/[<>]/g, "")
        .slice(0, maxLength);
}

function mapPlace(place: GooglePlace) {
    return {
        id: place.id || crypto.randomUUID(),
        name: place.displayName?.text || "مرکز صحی بدون نام",
        address: place.formattedAddress || "آدرس ثبت نشده است",
        phone: place.nationalPhoneNumber || null,
        website: place.websiteUri || null,
        mapsUrl: place.googleMapsUri || null,
        rating:
            typeof place.rating === "number"
                ? place.rating
                : null,
        reviewCount:
            typeof place.userRatingCount === "number"
                ? place.userRatingCount
                : null,
        type:
            place.primaryTypeDisplayName?.text ||
            place.types?.[0] ||
            "مرکز صحی",
    };
}

async function searchGooglePlaces(
    query: string,
    apiKey: string
): Promise<GooglePlace[]> {
    const response = await fetch(GOOGLE_PLACES_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-Goog-Api-Key": apiKey,
            "X-Goog-FieldMask": [
                "places.id",
                "places.displayName",
                "places.formattedAddress",
                "places.nationalPhoneNumber",
                "places.websiteUri",
                "places.googleMapsUri",
                "places.rating",
                "places.userRatingCount",
                "places.types",
                "places.primaryTypeDisplayName",
            ].join(","),
        },
        body: JSON.stringify({
            textQuery: query,
            languageCode: "en",
            regionCode: "AF",
            pageSize: 20,
        }),
        cache: "no-store",
    });

    const data =
        (await response.json()) as GooglePlacesResponse;

    if (!response.ok) {
        console.error(
            "Google Places API error:",
            data.error?.status,
            data.error?.message
        );

        throw new Error(
            data.error?.message ||
                "Google Places نتوانست جست‌وجو را انجام دهد."
        );
    }

    return data.places || [];
}

export async function POST(request: NextRequest) {
    try {
        const apiKey = process.env.GOOGLE_MAPS_API_KEY;

        if (!apiKey) {
            return NextResponse.json(
                {
                    success: false,
                    error:
                        "کلید Google Maps تنظیم نشده است. GOOGLE_MAPS_API_KEY را در فایل .env.local اضافه کن.",
                    results: [],
                },
                { status: 500 }
            );
        }

        let body: {
            province?: unknown;
            specialty?: unknown;
        };

        try {
            body = await request.json();
        } catch {
            return NextResponse.json(
                {
                    success: false,
                    error: "درخواست ارسال‌شده معتبر نیست.",
                    results: [],
                },
                { status: 400 }
            );
        }

        const province = cleanText(body.province, 80);
        const specialty = cleanText(body.specialty, 40);

        if (!province || !specialty) {
            return NextResponse.json(
                {
                    success: false,
                    error: "لطفاً ولایت و تخصص مورد نظر را انتخاب کن.",
                    results: [],
                },
                { status: 400 }
            );
        }

        const specialtyQueries =
            SPECIALTY_QUERIES[specialty];

        if (!specialtyQueries) {
            return NextResponse.json(
                {
                    success: false,
                    error: "تخصص انتخاب‌شده معتبر نیست.",
                    results: [],
                },
                { status: 400 }
            );
        }

        const location = `${province}, Afghanistan`;

        // جست‌وجوی مراکز بر اساس تخصص و ولایت
        const primaryQueries = specialtyQueries.map(
            (item) => `${item} in ${location}`
        );

        const primaryResults = await Promise.all(
            primaryQueries.map((query) =>
                searchGooglePlaces(query, apiKey)
            )
        );

        const uniquePlaces = new Map<string, GooglePlace>();

        for (const places of primaryResults) {
            for (const place of places) {
                if (place.id) {
                    uniquePlaces.set(place.id, place);
                }
            }
        }

        let fallbackUsed = false;

        // اگر نتیجه‌ای برای تخصص پیدا نشد،
        // جست‌وجوی عمومی مراکز صحی همان ولایت انجام می‌شود.
        if (uniquePlaces.size === 0) {
            fallbackUsed = true;

            const fallbackQueries = [
                `Hospital in ${location}`,
                `Medical clinic in ${location}`,
                `Health center in ${location}`,
            ];

            const fallbackResults = await Promise.all(
                fallbackQueries.map((query) =>
                    searchGooglePlaces(query, apiKey)
                )
            );

            for (const places of fallbackResults) {
                for (const place of places) {
                    if (place.id) {
                        uniquePlaces.set(place.id, place);
                    }
                }
            }
        }

        const results = Array.from(uniquePlaces.values())
            .slice(0, 30)
            .map(mapPlace);

        return NextResponse.json(
            {
                success: true,
                province,
                specialty,
                fallbackUsed,
                total: results.length,
                results,
                message:
                    results.length > 0
                        ? "نتایج جست‌وجو دریافت شد."
                        : "در این ولایت نتیجه‌ای پیدا نشد.",
            },
            {
                status: 200,
                headers: {
                    "Cache-Control": "no-store",
                },
            }
        );
    } catch (error) {
        console.error("Doctors API error:", error);

        return NextResponse.json(
            {
                success: false,
                error:
                    error instanceof Error
                        ? error.message
                        : "در هنگام جست‌وجو مشکلی رخ داد.",
                results: [],
            },
            { status: 500 }
        );
    }
}
