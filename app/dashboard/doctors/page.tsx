
"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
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
    ChevronDown,
    MapPinned,
    ArrowUpLeft,
    RefreshCw,
    Sparkles,
    Building2,
    X,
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
        description: "خدمات مربوط به ولادت و مراقبت مادر",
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

type ApiResponse = {
    results?: DoctorPlace[];
    fallbackUsed?: boolean;
    error?: string;
};

const PROFILE_KEY = "madar-health-profile";
const PROVINCE_KEY = "madar-doctor-search-province";

export default function DoctorsPage() {
    const [province, setProvince] = useState("Kabul");
    const [specialty, setSpecialty] = useState("gynecologist");

    const [profile, setProfile] = useState<HealthProfile | null>(null);
    const [profileLoaded, setProfileLoaded] = useState(false);

    const [results, setResults] = useState<DoctorPlace[]>([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);
    const [error, setError] = useState("");
    const [fallbackUsed, setFallbackUsed] = useState(false);

    const [provinceSearch, setProvinceSearch] = useState("");
    const [showAllProvinces, setShowAllProvinces] = useState(false);

    const [lastSearch, setLastSearch] = useState<{
        province: string;
        specialty: string;
    } | null>(null);

    useEffect(() => {
        try {
            const saved = localStorage.getItem(PROFILE_KEY);

            if (saved) {
                const parsed = JSON.parse(saved) as HealthProfile;
                setProfile(parsed);

                if (parsed.statuses?.includes("pregnant")) {
                    setSpecialty("gynecologist");
                } else if (
                    parsed.statuses?.includes("breastfeeding")
                ) {
                    setSpecialty("pediatrician");
                } else if (
                    parsed.statuses?.includes("postpartum")
                ) {
                    setSpecialty("maternity");
                } else if (
                    parsed.statuses?.includes("planning")
                ) {
                    setSpecialty("gynecologist");
                }
            }

            const savedProvince = localStorage.getItem(PROVINCE_KEY);

            if (
                savedProvince &&
                provinces.some((item) => item.value === savedProvince)
            ) {
                setProvince(savedProvince);
            }
        } catch {
            // در صورت خراب بودن اطلاعات ذخیره‌شده، صفحه همچنان کار می‌کند.
        } finally {
            setProfileLoaded(true);
        }
    }, []);

    const selectedProvince = provinces.find(
        (item) => item.value === province
    );

    const selectedSpecialty = specialties.find(
        (item) => item.value === specialty
    );

    const filteredProvinces = useMemo(() => {
        const query = provinceSearch.trim();

        if (!query) return provinces;

        return provinces.filter((item) =>
            item.label.includes(query)
        );
    }, [provinceSearch]);

    const hasProfile = Boolean(profile?.statuses?.length);

    const recommendation = useMemo(() => {
        const statuses = profile?.statuses || [];

        if (statuses.includes("pregnant")) {
            return {
                title: "مراقبت دوران بارداری",
                description:
                    "برای پیگیری سلامت خود و جنین، جست‌وجوی متخصص نسایی و ولادی می‌تواند مناسب باشد.",
                specialty: "gynecologist",
                icon: HeartPulse,
            };
        }

        if (statuses.includes("breastfeeding")) {
            return {
                title: "مراقبت مادر و طفل",
                description:
                    "برای بررسی رشد و وضعیت صحی طفل، می‌توانید متخصص اطفال یا مرکز صحی را جست‌وجو کنید.",
                specialty: "pediatrician",
                icon: Baby,
            };
        }

        if (statuses.includes("postpartum")) {
            return {
                title: "مراقبت پس از ولادت",
                description:
                    "معاینه مادر پس از ولادت و بررسی سلامت طفل اهمیت دارد.",
                specialty: "maternity",
                icon: Hospital,
            };
        }

        if (statuses.includes("planning")) {
            return {
                title: "آمادگی پیش از بارداری",
                description:
                    "برای بررسی وضعیت صحت و آمادگی پیش از بارداری، با متخصص نسایی و ولادی مشوره کنید.",
                specialty: "gynecologist",
                icon: HeartPulse,
            };
        }

        return null;
    }, [profile]);

    const handleSearch = async (event?: FormEvent<HTMLFormElement>) => {
        event?.preventDefault();

        if (loading) return;

        setLoading(true);
        setError("");
        setResults([]);
        setSearched(false);
        setFallbackUsed(false);

        try {
            localStorage.setItem(PROVINCE_KEY, province);

            const response = await fetch("/api/doctors", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    province,
                    specialty,
                }),
                cache: "no-store",
            });

            const data = (await response.json()) as ApiResponse;

            if (!response.ok) {
                throw new Error(
                    data.error || "جست‌وجوی مراکز صحی موفق نشد."
                );
            }

            const places = Array.isArray(data.results)
                ? data.results
                : [];

            setResults(places);
            setFallbackUsed(Boolean(data.fallbackUsed));
            setSearched(true);
            setLastSearch({ province, specialty });
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید."
            );
        } finally {
            setLoading(false);
        }
    };

    const resetSearch = () => {
        setResults([]);
        setSearched(false);
        setError("");
        setFallbackUsed(false);
        setLastSearch(null);
    };

    const chooseRecommendation = () => {
        if (!recommendation) return;

        setSpecialty(recommendation.specialty);
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    const resultProvince = provinces.find(
        (item) => item.value === lastSearch?.province
    );

    const resultSpecialty = specialties.find(
        (item) => item.value === lastSearch?.specialty
    );

    return (
        <main
            dir="rtl"
            className="mx-auto max-w-7xl space-y-7 pb-10"
        >
            {/* Header */}
            <section className="relative isolate overflow-hidden rounded-[30px] bg-[#62527A] px-6 py-8 text-white sm:px-9 sm:py-10">
                <div className="pointer-events-none absolute -left-16 -top-20 h-64 w-64 rounded-full bg-white/[0.06] blur-2xl" />
                <div className="pointer-events-none absolute -bottom-28 right-1/3 h-72 w-72 rounded-full bg-[#AFA0C8]/20 blur-3xl" />

                <div className="relative flex flex-col justify-between gap-7 md:flex-row md:items-center">
                    <div className="max-w-2xl">
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium text-white/90">
                            <Stethoscope size={16} />
                            راهنمای خدمات صحی MADAR
                        </div>

                        <h1 className="text-2xl font-bold leading-relaxed sm:text-3xl lg:text-4xl">
                            مراقبت صحی، نزدیک‌تر به شما
                        </h1>

                        <p className="mt-4 max-w-xl text-sm leading-8 text-white/75 sm:text-base">
                            داکتران، شفاخانه‌ها و مراکز صحی را در ولایت
                            خود جست‌وجو کنید و معلومات تماس و موقعیت آن‌ها
                            را ببینید.
                        </p>

                        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-white/70">
                            <span className="flex items-center gap-2">
                                <MapPin size={15} />
                                جست‌وجو در ولایت‌های افغانستان
                            </span>
                            <span className="hidden h-1 w-1 rounded-full bg-white/50 sm:block" />
                            <span className="flex items-center gap-2">
                                <ShieldCheck size={15} />
                                معلومات از Google Maps
                            </span>
                        </div>
                    </div>

                    <div className="flex h-24 w-24 shrink-0 items-center justify-center self-start rounded-[28px] border border-white/15 bg-white/10 md:h-32 md:w-32 md:self-center">
                        <Hospital
                            className="text-white"
                            size={55}
                            strokeWidth={1.4}
                        />
                    </div>
                </div>
            </section>

            {/* Recommendation */}
            {profileLoaded && recommendation && (
                <section className="relative overflow-hidden rounded-[24px] border border-[#E8E1ED] bg-[#F7F3FA] p-5 sm:p-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#62527A] shadow-sm">
                            <Sparkles size={23} />
                        </div>

                        <div className="min-w-0 flex-1">
                            <div className="mb-1 flex flex-wrap items-center gap-2">
                                <h2 className="font-bold text-[#302B36]">
                                    پیشنهاد مناسب شما
                                </h2>
                                <span className="rounded-full bg-white px-3 py-1 text-[10px] font-medium text-[#62527A]">
                                    بر اساس وضعیت ثبت‌شده
                                </span>
                            </div>

                            <p className="text-sm font-semibold text-[#62527A]">
                                {recommendation.title}
                            </p>
                            <p className="mt-1 text-sm leading-7 text-gray-600">
                                {recommendation.description}
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={chooseRecommendation}
                            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#62527A] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#514263]"
                        >
                            انتخاب تخصص
                            <ArrowUpLeft size={16} />
                        </button>
                    </div>
                </section>
            )}

            {/* Search form */}
            <section className="overflow-hidden rounded-[28px] border border-[#EEE9F1] bg-white shadow-sm">
                <div className="border-b border-[#F0ECF3] px-5 py-5 sm:px-7">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2EEF6] text-[#62527A]">
                            <Search size={21} />
                        </div>

                        <div>
                            <h2 className="font-bold text-[#302B36]">
                                جست‌وجوی خدمات صحی
                            </h2>
                            <p className="mt-1 text-xs text-gray-500">
                                ولایت و نوع خدمات مورد نیاز را انتخاب کنید.
                            </p>
                        </div>
                    </div>
                </div>

                <form onSubmit={handleSearch} className="p-5 sm:p-7">
                    <div className="grid gap-6 md:grid-cols-2">
                        {/* Province */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#302B36]">
                                ولایت محل زندگی
                            </label>

                            <div className="relative">
                                <MapPin
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8E829D]"
                                    size={18}
                                />

                                <select
                                    value={province}
                                    onChange={(event) => {
                                        setProvince(event.target.value);
                                        resetSearch();
                                    }}
                                    className="w-full appearance-none rounded-xl border border-[#E8E2EC] bg-[#FBF9F6] py-3.5 pl-10 pr-11 text-sm text-[#302B36] outline-none transition focus:border-[#62527A] focus:ring-4 focus:ring-[#62527A]/10"
                                >
                                    {provinces.map((item) => (
                                        <option
                                            key={item.value}
                                            value={item.value}
                                        >
                                            {item.label}
                                        </option>
                                    ))}
                                </select>

                                <ChevronDown
                                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                    size={17}
                                />
                            </div>

                            <p className="mt-2 text-xs text-gray-400">
                                ولایت مورد نظر خود را انتخاب کنید.
                            </p>
                        </div>

                        {/* Specialty */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#302B36]">
                                نوع داکتر یا مرکز صحی
                            </label>

                            <div className="relative">
                                <Stethoscope
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8E829D]"
                                    size={18}
                                />

                                <select
                                    value={specialty}
                                    onChange={(event) => {
                                        setSpecialty(event.target.value);
                                        resetSearch();
                                    }}
                                    className="w-full appearance-none rounded-xl border border-[#E8E2EC] bg-[#FBF9F6] py-3.5 pl-10 pr-11 text-sm text-[#302B36] outline-none transition focus:border-[#62527A] focus:ring-4 focus:ring-[#62527A]/10"
                                >
                                    {specialties.map((item) => (
                                        <option
                                            key={item.value}
                                            value={item.value}
                                        >
                                            {item.label}
                                        </option>
                                    ))}
                                </select>

                                <ChevronDown
                                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                    size={17}
                                />
                            </div>

                            <p className="mt-2 text-xs text-gray-400">
                                نوع خدمات صحی مورد نیاز خود را انتخاب کنید.
                            </p>
                        </div>
                    </div>

                    {/* Selected specialty */}
                    {selectedSpecialty && (
                        <div className="mt-6 flex items-center gap-3 rounded-2xl border border-[#EAE4EF] bg-[#F8F5FA] p-4">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#62527A]">
                                <selectedSpecialty.icon size={22} />
                            </div>

                            <div className="min-w-0">
                                <p className="text-sm font-bold text-[#302B36]">
                                    {selectedSpecialty.label}
                                </p>
                                <p className="mt-1 text-xs text-gray-500">
                                    {selectedSpecialty.description}
                                </p>
                            </div>
                        </div>
                    )}

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                        <button
                            type="submit"
                            disabled={loading}
                            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#62527A] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#514263] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                        >
                            {loading ? (
                                <>
                                    <LoaderCircle
                                        className="animate-spin"
                                        size={19}
                                    />
                                    در حال جست‌وجو...
                                </>
                            ) : (
                                <>
                                    <Search size={19} />
                                    جست‌وجوی مراکز صحی
                                </>
                            )}
                        </button>

                        {(searched || error) && (
                            <button
                                type="button"
                                onClick={resetSearch}
                                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#E8E2EC] px-5 py-3 text-sm font-semibold text-[#62527A] transition hover:bg-[#F7F3FA]"
                            >
                                <RefreshCw size={16} />
                                پاک‌کردن نتایج
                            </button>
                        )}
                    </div>

                    {error && (
                        <div className="mt-5 flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4 text-sm leading-7 text-red-700">
                            <Info className="mt-1 shrink-0" size={18} />
                            <p>{error}</p>
                        </div>
                    )}
                </form>
            </section>

            {/* Search results */}
            {searched && (
                <section className="space-y-5">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                        <div>
                            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-[#8E829D]">
                                <span>نتایج جست‌وجو</span>
                                <span className="h-1 w-1 rounded-full bg-[#AFA0C8]" />
                                <span>Google Maps</span>
                            </div>

                            <h2 className="text-xl font-bold text-[#302B36]">
                                مراکز صحی پیدا‌شده
                            </h2>

                            <p className="mt-2 text-sm text-gray-500">
                                {resultSpecialty?.label} در{" "}
                                {resultProvince?.label}
                            </p>
                        </div>

                        <div className="inline-flex w-fit items-center gap-2 rounded-full bg-[#F2EEF6] px-4 py-2 text-sm font-semibold text-[#62527A]">
                            <Building2 size={16} />
                            {results.length} مرکز
                        </div>
                    </div>

                    {fallbackUsed && results.length > 0 && (
                        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
                            <Info
                                className="mt-1 shrink-0 text-amber-700"
                                size={19}
                            />
                            <p className="text-sm leading-7 text-amber-900">
                                نتیجهٔ دقیق برای تخصص انتخاب‌شده پیدا نشد؛
                                بنابراین مراکز صحی عمومی این ولایت نمایش
                                داده شده‌اند.
                            </p>
                        </div>
                    )}

                    {results.length === 0 ? (
                        <div className="rounded-[26px] border border-[#EEE9F1] bg-white px-6 py-12 text-center">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F2EEF6] text-[#AFA0C8]">
                                <Search size={30} />
                            </div>

                            <h3 className="mt-5 text-lg font-bold text-[#302B36]">
                                نتیجه‌ای پیدا نشد
                            </h3>

                            <p className="mx-auto mt-2 max-w-md text-sm leading-8 text-gray-500">
                                برای این جست‌وجو معلوماتی پیدا نشد. می‌توانید
                                نوع مرکز صحی را تغییر دهید یا ولایت دیگری را
                                انتخاب کنید.
                            </p>

                            <button
                                type="button"
                                onClick={resetSearch}
                                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#62527A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#514263]"
                            >
                                جست‌وجوی دوباره
                                <RefreshCw size={16} />
                            </button>
                        </div>
                    ) : (
                        <div className="grid gap-5 md:grid-cols-2">
                            {results.map((place, index) => (
                                <article
                                    key={place.id || `${place.name}-${index}`}
                                    className="group flex h-full flex-col rounded-[24px] border border-[#EEE9F1] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#D9CDE4] hover:shadow-lg hover:shadow-[#62527A]/5 sm:p-6"
                                >
                                    <div className="flex items-start gap-3">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F2EEF6] text-[#62527A] transition group-hover:bg-[#62527A] group-hover:text-white">
                                            <Hospital size={23} />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <h3 className="font-bold leading-7 text-[#302B36]">
                                                {place.name}
                                            </h3>

                                            <span className="mt-2 inline-flex rounded-full bg-[#F7F3FA] px-3 py-1 text-xs text-[#62527A]">
                                                {place.type || "مرکز صحی"}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="mt-5 space-y-3">
                                        <div className="flex items-start gap-2.5 text-sm leading-7 text-gray-500">
                                            <MapPin
                                                className="mt-1 shrink-0 text-[#9EB7A5]"
                                                size={17}
                                            />
                                            <span>{place.address || "آدرس ثبت نشده است."}</span>
                                        </div>

                                        {place.phone && (
                                            <a
                                                href={`tel:${place.phone}`}
                                                className="flex items-center gap-2 text-sm text-[#62527A] transition hover:text-[#302B36]"
                                                dir="ltr"
                                            >
                                                <Phone size={16} />
                                                <span>{place.phone}</span>
                                            </a>
                                        )}

                                        {place.rating !== null &&
                                            place.rating !== undefined && (
                                                <div className="flex items-center gap-2 text-sm text-gray-500">
                                                    <Star
                                                        size={16}
                                                        className="text-amber-500"
                                                        fill="currentColor"
                                                    />
                                                    <span>
                                                        {place.rating} از ۵
                                                        {place.reviewCount !== null &&
                                                            place.reviewCount !== undefined
                                                            ? ` · ${place.reviewCount} نظر`
                                                            : ""}
                                                    </span>
                                                </div>
                                            )}
                                    </div>

                                    <div className="mt-auto flex flex-wrap gap-2 border-t border-[#F0ECF3] pt-5">
                                        {place.mapsUrl && (
                                            <a
                                                href={place.mapsUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#62527A] px-3 py-3 text-xs font-semibold text-white transition hover:bg-[#514263] sm:flex-none sm:px-4 sm:text-sm"
                                            >
                                                <MapPinned size={16} />
                                                موقعیت روی نقشه
                                                <ExternalLink size={13} />
                                            </a>
                                        )}

                                        {place.phone && (
                                            <a
                                                href={`tel:${place.phone}`}
                                                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#E8E2EC] px-3 py-3 text-xs font-semibold text-[#62527A] transition hover:bg-[#F7F3FA] sm:flex-none sm:px-4 sm:text-sm"
                                            >
                                                <Phone size={16} />
                                                تماس
                                            </a>
                                        )}

                                        {place.website && (
                                            <a
                                                href={place.website}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8E2EC] px-3 py-3 text-xs font-semibold text-[#62527A] transition hover:bg-[#F7F3FA]"
                                            >
                                                <Globe size={16} />
                                                وب‌سایت
                                            </a>
                                        )}
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            )}

            {/* Initial state */}
            {!searched && !loading && !error && (
                <section className="rounded-[26px] border border-dashed border-[#DCD3E5] bg-[#FBF9FC] px-6 py-10 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#62527A] shadow-sm">
                        <MapPinned size={29} />
                    </div>

                    <h2 className="mt-5 text-lg font-bold text-[#302B36]">
                        مراکز صحی مورد نیاز خود را پیدا کنید
                    </h2>

                    <p className="mx-auto mt-2 max-w-md text-sm leading-8 text-gray-500">
                        ولایت و تخصص مورد نظر را انتخاب کرده و دکمهٔ
                        جست‌وجو را بزنید تا مراکز صحی موجود نمایش داده شوند.
                    </p>
                </section>
            )}

            {/* Trust and safety */}
            <section className="rounded-[24px] border border-[#EEE9F1] bg-white p-5 sm:p-6">
                <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F2EEF6] text-[#62527A]">
                        <ShieldCheck size={21} />
                    </div>

                    <div>
                        <h3 className="font-bold text-[#302B36]">
                            پیش از مراجعه به مرکز صحی
                        </h3>

                        <p className="mt-2 text-sm leading-8 text-gray-500">
                            پیش از مراجعه، با مرکز صحی تماس بگیرید و درباره
                            حضور داکتر متخصص، ساعات کاری، هزینهٔ معاینه و
                            خدمات موجود معلومات بگیرید. معلومات و امتیازهای
                            نمایش‌داده‌شده از Google Maps دریافت می‌شوند و
                            تأییدکنندهٔ تخصص یا کیفیت خدمات طبی نیستند.
                        </p>
                    </div>
                </div>
            </section>

            <section className="rounded-[22px] bg-[#F2EEF6] p-5">
                <div className="flex items-start gap-3">
                    <Info
                        className="mt-1 shrink-0 text-[#62527A]"
                        size={21}
                    />
                    <p className="text-sm leading-8 text-[#62527A]">
                        اگر علایم خطر مانند خون‌ریزی شدید، تشنج، دشواری
                        تنفس یا بی‌حالی شدید وجود دارد، جست‌وجوی آنلاین را
                        منتظر نمانید؛ فوراً به نزدیک‌ترین مرکز عاجل صحی
                        مراجعه کنید.
                    </p>
                </div>
            </section>
        </main>
    );
}
