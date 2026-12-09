
"use client";

import { useEffect, useState } from "react";
import {
    Search,
    MapPin,
    Phone,
    Globe,
    Star,
    Stethoscope,
    HeartPulse,
    Baby,
    Hospital,
    ExternalLink,
    LoaderCircle,
    Info,
    ShieldCheck,
} from "lucide-react";

const provinces = [
    { value: "Kabul", label: "کابل" },
    { value: "Kapisa", label: "کاپیسا" },
    { value: "Parwan", label: "پروان" },
    { value: "Wardak", label: "میدان وردک" },
    { value: "Logar", label: "لوگر" },
    { value: "Nangarhar", label: "ننگرهار" },
    { value: "Laghman", label: "لغمان" },
    { value: "Panjsher", label: "پنجشیر" },
    { value: "Baghlan", label: "بغلان" },
    { value: "Bamyan", label: "بامیان" },
    { value: "Ghazni", label: "غزنی" },
    { value: "Paktia", label: "پکتیا" },
    { value: "Paktika", label: "پکتیکا" },
    { value: "Khost", label: "خوست" },
    { value: "Kunar", label: "کنر" },
    { value: "Nuristan", label: "نورستان" },
    { value: "Badakhshan", label: "بدخشان" },
    { value: "Takhar", label: "تخار" },
    { value: "Kunduz", label: "کندز" },
    { value: "Samangan", label: "سمنگان" },
    { value: "Balkh", label: "بلخ" },
    { value: "Jawzjan", label: "جوزجان" },
    { value: "Faryab", label: "فاریاب" },
    { value: "Sar-e Pol", label: "سرپل" },
    { value: "Ghor", label: "غور" },
    { value: "Daykundi", label: "دایکندی" },
    { value: "Uruzgan", label: "ارزگان" },
    { value: "Zabul", label: "زابل" },
    { value: "Kandahar", label: "قندهار" },
    { value: "Helmand", label: "هلمند" },
    { value: "Nimroz", label: "نیمروز" },
    { value: "Farah", label: "فراه" },
    { value: "Herat", label: "هرات" },
    { value: "Badghis", label: "بادغیس" },
];

const specialties = [
    {
        value: "gynecologist",
        label: "متخصص نسایی و ولادی",
        description: "مراقبت دوران بارداری و صحت زنان",
        icon: HeartPulse,
    },
    {
        value: "pediatrician",
        label: "متخصص اطفال",
        description: "صحت، رشد و مراقبت طفل",
        icon: Baby,
    },
    {
        value: "maternity",
        label: "شفاخانه و مرکز ولادی",
        description: "خدمات مربوط به ولادت و مادر",
        icon: Hospital,
    },
    {
        value: "general",
        label: "داکتر عمومی",
        description: "معاینه و بررسی عمومی صحت",
        icon: Stethoscope,
    },
    {
        value: "healthCenter",
        label: "مرکز صحی",
        description: "کلینیک‌ها و مراکز خدمات صحی",
        icon: MapPin,
    },
];

type DoctorPlace = {
    id: string;
    name: string;
    address: string;
    phone: string | null;
    website: string | null;
    mapsUrl: string | null;
    rating: number | null;
    reviewCount: number | null;
    type: string;
};

type HealthProfile = {
    statuses?: string[];
    details?: {
        babyBirthDate?: string;
    };
};

export default function DoctorsPage() {
    const [province, setProvince] = useState("Kabul");
    const [specialty, setSpecialty] = useState("gynecologist");
    const [results, setResults] = useState<DoctorPlace[]>([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);
    const [error, setError] = useState("");
    const [fallbackUsed, setFallbackUsed] = useState(false);
    const [profile, setProfile] = useState<HealthProfile | null>(null);

    useEffect(() => {
        try {
            const saved = localStorage.getItem("madar-health-profile");

            if (saved) {
                const parsed = JSON.parse(saved) as HealthProfile;
                setProfile(parsed);

                const savedProvince = localStorage.getItem(
                    "madar-doctor-search-province"
                );

                if (
                    savedProvince &&
                    provinces.some((item) => item.value === savedProvince)
                ) {
                    setProvince(savedProvince);
                }

                if (parsed.statuses?.includes("pregnant")) {
                    setSpecialty("gynecologist");
                } else if (
                    parsed.statuses?.includes("breastfeeding") ||
                    parsed.statuses?.includes("postpartum")
                ) {
                    setSpecialty("pediatrician");
                } else if (parsed.statuses?.includes("planning")) {
                    setSpecialty("gynecologist");
                }
            }
        } catch {
            setError("خواندن وضعیت صحی ذخیره‌شده ممکن نشد.");
        }
    }, []);

    const selectedProvince = provinces.find(
        (item) => item.value === province
    );

    const selectedSpecialty = specialties.find(
        (item) => item.value === specialty
    );

    const searchDoctors = async () => {
        setLoading(true);
        setError("");
        setResults([]);
        setSearched(false);
        setFallbackUsed(false);

        localStorage.setItem("madar-doctor-search-province", province);

        try {
            const response = await fetch("/api/doctors", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    province,
                    specialty,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error || "جست‌وجو با مشکل روبه‌رو شد."
                );
            }

            setResults(data.results || []);
            setFallbackUsed(Boolean(data.fallbackUsed));
            setSearched(true);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "ارتباط با سرور برقرار نشد."
            );
        } finally {
            setLoading(false);
        }
    };

    const hasProfile = Boolean(profile?.statuses?.length);

    const recommendation = () => {
        if (profile?.statuses?.includes("pregnant")) {
            return "با توجه به ثبت وضعیت بارداری شما، مراجعه به متخصص نسایی و ولادی برای بررسی و پیگیری مراقبت‌های بارداری پیشنهاد می‌شود.";
        }

        if (profile?.statuses?.includes("breastfeeding")) {
            return "با توجه به وضعیت شیردهی شما، بررسی دوره‌ای صحت و رشد طفل توسط متخصص اطفال می‌تواند مفید باشد.";
        }

        if (profile?.statuses?.includes("postpartum")) {
            return "پس از ولادت، معاینه مادر و بررسی سلامت طفل اهمیت دارد. می‌توانید مراکز مربوط به مادر و اطفال را جست‌وجو کنید.";
        }

        if (profile?.statuses?.includes("planning")) {
            return "برای آمادگی پیش از بارداری، مشوره با متخصص نسایی و ولادی یا داکتر عمومی مفید است.";
        }

        return "نوع داکتر مورد نیاز خود را انتخاب کنید تا مراکز صحی مرتبط در ولایت شما جست‌وجو شوند.";
    };

    return (
        <div dir="rtl" className="mx-auto max-w-7xl space-y-8">
            <section className="overflow-hidden rounded-3xl bg-[#62527A] p-6 text-white sm:p-8">
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                    <div>
                        <div className="mb-3 flex items-center gap-2 text-sm text-white/80">
                            <Stethoscope size={19} />
                            راهنمای دسترسی به خدمات صحی
                        </div>

                        <h1 className="text-2xl font-bold sm:text-3xl">
                            پیدا کردن داکتر و مرکز صحی
                        </h1>

                        <p className="mt-3 max-w-2xl text-sm leading-8 text-white/80">
                            ولایت محل زندگی و نوع داکتر مورد نیاز خود را
                            انتخاب کنید تا مراکز صحی مرتبط برای شما جست‌وجو
                            شوند.
                        </p>
                    </div>

                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15">
                        <Hospital size={33} />
                    </div>
                </div>
            </section>

            {hasProfile && (
                <section className="rounded-2xl border border-[#E5DDEC] bg-[#F7F3FA] p-5">
                    <div className="flex gap-3">
                        <HeartPulse
                            className="mt-1 shrink-0 text-[#62527A]"
                            size={22}
                        />
                        <div>
                            <h2 className="font-bold text-[#302B36]">
                                پیشنهاد بر اساس وضعیت صحی شما
                            </h2>
                            <p className="mt-2 text-sm leading-7 text-gray-600">
                                {recommendation()}
                            </p>
                        </div>
                    </div>
                </section>
            )}

            <section className="rounded-3xl border border-[#EEE9F1] bg-white p-5 sm:p-8">
                <div className="mb-6">
                    <h2 className="text-xl font-bold text-[#302B36]">
                        جست‌وجوی مراکز صحی
                    </h2>
                    <p className="mt-2 text-sm leading-7 text-gray-500">
                        مشخصات مورد نیاز را انتخاب کنید.
                    </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                    <label>
                        <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                            ولایت محل زندگی
                        </span>

                        <select
                            value={province}
                            onChange={(e) => setProvince(e.target.value)}
                            className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-4 py-3 outline-none focus:border-[#62527A]"
                        >
                            {provinces.map((item) => (
                                <option key={item.value} value={item.value}>
                                    {item.label}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label>
                        <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                            نوع داکتر یا مرکز صحی
                        </span>

                        <select
                            value={specialty}
                            onChange={(e) => setSpecialty(e.target.value)}
                            className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-4 py-3 outline-none focus:border-[#62527A]"
                        >
                            {specialties.map((item) => (
                                <option key={item.value} value={item.value}>
                                    {item.label}
                                </option>
                            ))}
                        </select>
                    </label>
                </div>

                {selectedSpecialty && (
                    <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#F7F3FA] p-4">
                        <selectedSpecialty.icon
                            className="shrink-0 text-[#62527A]"
                            size={22}
                        />
                        <div>
                            <p className="font-semibold text-[#302B36]">
                                {selectedSpecialty.label}
                            </p>
                            <p className="mt-1 text-sm text-gray-500">
                                {selectedSpecialty.description}
                            </p>
                        </div>
                    </div>
                )}

                <button
                    onClick={searchDoctors}
                    disabled={loading}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#62527A] px-6 py-3.5 font-semibold text-white transition hover:bg-[#514263] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                    {loading ? (
                        <>
                            <LoaderCircle className="animate-spin" size={19} />
                            در حال جست‌وجو...
                        </>
                    ) : (
                        <>
                            <Search size={19} />
                            جست‌وجوی داکتران
                        </>
                    )}
                </button>

                {error && (
                    <p className="mt-4 rounded-xl bg-red-50 p-4 text-sm leading-7 text-red-700">
                        {error}
                    </p>
                )}
            </section>

            {searched && (
                <section className="space-y-5">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <div>
                            <h2 className="text-xl font-bold text-[#302B36]">
                                نتایج جست‌وجو
                            </h2>
                            <p className="mt-2 text-sm text-gray-500">
                                {selectedSpecialty?.label} در{" "}
                                {selectedProvince?.label}
                            </p>
                        </div>

                        <span className="rounded-full bg-[#F2EEF6] px-4 py-2 text-sm text-[#62527A]">
                            {results.length} نتیجه
                        </span>
                    </div>

                    {fallbackUsed && results.length > 0 && (
                        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-7 text-amber-900">
                            نتیجه دقیق برای تخصص انتخاب‌شده پیدا نشد؛
                            مراکز صحی عمومی ولایت نمایش داده شده‌اند.
                        </div>
                    )}

                    {results.length === 0 ? (
                        <div className="rounded-2xl border border-[#EEE9F1] bg-white p-8 text-center">
                            <Search
                                className="mx-auto mb-4 text-[#AFA0C8]"
                                size={35}
                            />
                            <h3 className="font-bold text-[#302B36]">
                                نتیجه‌ای پیدا نشد
                            </h3>
                            <p className="mt-2 text-sm leading-7 text-gray-500">
                                ممکن است اطلاعات مراکز صحی این ولایت در
                                Google Maps کامل نباشد. نوع مرکز را تغییر
                                دهید یا از مرکز صحی محلی معلومات بگیرید.
                            </p>
                        </div>
                    ) : (
                        <div className="grid gap-5 md:grid-cols-2">
                            {results.map((place) => (
                                <article
                                    key={place.id || place.name}
                                    className="rounded-2xl border border-[#EEE9F1] bg-white p-5 transition hover:shadow-md"
                                >
                                    <div className="flex items-start gap-3">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F2EEF6] text-[#62527A]">
                                            <Hospital size={24} />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <h3 className="font-bold leading-7 text-[#302B36]">
                                                {place.name}
                                            </h3>
                                            <span className="mt-1 inline-block rounded-full bg-[#F7F3FA] px-3 py-1 text-xs text-[#62527A]">
                                                {place.type}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="mt-5 space-y-3">
                                        <div className="flex gap-2 text-sm leading-7 text-gray-500">
                                            <MapPin
                                                className="mt-1 shrink-0 text-[#9EB7A5]"
                                                size={17}
                                            />
                                            <span>{place.address}</span>
                                        </div>

                                        {place.phone && (
                                            <a
                                                href={`tel:${place.phone}`}
                                                className="flex items-center gap-2 text-sm text-[#62527A] hover:underline"
                                            >
                                                <Phone size={17} />
                                                {place.phone}
                                            </a>
                                        )}

                                        {place.rating !== null && (
                                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                                <Star
                                                    size={17}
                                                    className="text-amber-500"
                                                    fill="currentColor"
                                                />
                                                <span>
                                                    {place.rating} از ۵
                                                    {place.reviewCount !== null
                                                        ? ` (${place.reviewCount} نظر)`
                                                        : ""}
                                                </span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="mt-5 flex flex-wrap gap-2 border-t border-[#F0ECF3] pt-4">
                                        {place.mapsUrl && (
                                            <a
                                                href={place.mapsUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-2 rounded-lg bg-[#62527A] px-4 py-2.5 text-sm font-semibold text-white"
                                            >
                                                <MapPin size={16} />
                                                مشاهده روی نقشه
                                            </a>
                                        )}

                                        {place.website && (
                                            <a
                                                href={place.website}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-2 rounded-lg bg-[#F2EEF6] px-4 py-2.5 text-sm font-semibold text-[#62527A]"
                                            >
                                                <Globe size={16} />
                                                وب‌سایت
                                                <ExternalLink size={14} />
                                            </a>
                                        )}
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            )}

            <section className="rounded-2xl border border-[#EEE9F1] bg-white p-5">
                <div className="flex gap-3">
                    <ShieldCheck
                        className="mt-1 shrink-0 text-[#62527A]"
                        size={22}
                    />
                    <div>
                        <h3 className="font-bold text-[#302B36]">
                            پیش از مراجعه به داکتر
                        </h3>
                        <p className="mt-2 text-sm leading-7 text-gray-500">
                            پیش از مراجعه، با مرکز صحی تماس بگیرید و درباره
                            حضور داکتر متخصص، ساعات کاری، هزینه معاینه و
                            خدمات موجود معلومات بگیرید. اطلاعات و امتیازهای
                            نمایش‌داده‌شده از فهرست Google Maps می‌آیند و
                            تأییدکننده تخصص یا کیفیت خدمات طبی نیستند.
                        </p>
                    </div>
                </div>
            </section>

            <section className="rounded-2xl bg-[#F2EEF6] p-5">
                <div className="flex gap-3">
                    <Info
                        className="mt-1 shrink-0 text-[#62527A]"
                        size={21}
                    />
                    <p className="text-sm leading-7 text-[#62527A]">
                        اگر علایم خطر مانند خون‌ریزی شدید، تشنج، دشواری
                        تنفس یا بی‌حالی شدید وجود دارد، جست‌وجوی آنلاین
                        را منتظر نمانید؛ فوراً به نزدیک‌ترین مرکز عاجل
                        صحی مراجعه کنید.
                    </p>
                </div>
            </section>
        </div>
    );
}
