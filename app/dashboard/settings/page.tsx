
"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import {
    UserRound,
    Mail,
    Baby,
    Save,
    Camera,
    ImagePlus,
    Heart,
    ShieldCheck,
    Loader2,
    CheckCircle2,
    AlertCircle,
    Trash2,
    LockKeyhole,
    RefreshCw,
    Settings2,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

type MessageType = "success" | "error";

export default function SettingsPage() {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [supabase] = useState(() => createClient());

    const [userId, setUserId] = useState("");
    const [fullName, setFullName] = useState("");
    const [babyName, setBabyName] = useState("");
    const [email, setEmail] = useState("");

    const [avatar, setAvatar] = useState("");
    const [savedAvatar, setSavedAvatar] = useState("");
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [avatarRemoved, setAvatarRemoved] = useState(false);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState<MessageType>("success");

    // پاک‌سازی آدرس موقتی عکس
    useEffect(() => {
        return () => {
            if (avatar.startsWith("blob:")) {
                URL.revokeObjectURL(avatar);
            }
        };
    }, [avatar]);

    // دریافت معلومات کاربر
    useEffect(() => {
        let mounted = true;

        async function loadProfile() {
            try {
                const {
                    data: { user },
                    error: userError,
                } = await supabase.auth.getUser();

                if (userError) throw userError;

                if (!user) {
                    if (mounted) {
                        setMessage("لطفاً ابتدا وارد حساب کاربری خود شوید.");
                        setMessageType("error");
                    }
                    return;
                }

                const { data: profile, error: profileError } = await supabase
                    .from("profiles")
                    .select("full_name, baby_name, avatar_url")
                    .eq("id", user.id)
                    .maybeSingle();

                if (profileError) throw profileError;

                if (!mounted) return;

                setUserId(user.id);
                setEmail(user.email ?? "");
                setFullName(
                    profile?.full_name ||
                    user.user_metadata?.full_name ||
                    ""
                );
                setBabyName(profile?.baby_name || "");
                setAvatar(profile?.avatar_url || "");
                setSavedAvatar(profile?.avatar_url || "");
            } catch (error) {
                console.error("Profile loading error:", error);

                if (mounted) {
                    setMessage("دریافت معلومات حساب موفق نشد. دوباره تلاش کنید.");
                    setMessageType("error");
                }
            } finally {
                if (mounted) setLoading(false);
            }
        }

        loadProfile();

        return () => {
            mounted = false;
        };
    }, [supabase]);

    function notify(text: string, type: MessageType) {
        setMessage(text);
        setMessageType(type);
    }

    // انتخاب عکس
    function handleImage(event: ChangeEvent<HTMLInputElement>) {
        const file = event.target.files?.[0];

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
        ];

        if (!allowedTypes.includes(file.type)) {
            notify("لطفاً عکس با فرمت JPG، PNG یا WEBP انتخاب کنید.", "error");
            event.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            notify("حجم عکس نباید بیشتر از ۵ مگابایت باشد.", "error");
            event.target.value = "";
            return;
        }

        setSelectedFile(file);
        setAvatar(URL.createObjectURL(file));
        setAvatarRemoved(false);
        setMessage("");
    }

    // حذف عکس
    function removeAvatar() {
        setAvatar("");
        setSelectedFile(null);
        setAvatarRemoved(true);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }

        notify("عکس پروفایل حذف شد. برای ثبت تغییرات، ذخیره را بزنید.", "success");
    }

    // استخراج مسیر عکس از URL
    function getStoragePath(publicUrl: string) {
        try {
            const url = new URL(publicUrl);
            const marker = "/storage/v1/object/public/avatars/";
            const index = url.pathname.indexOf(marker);

            if (index === -1) return null;

            return decodeURIComponent(
                url.pathname.slice(index + marker.length)
            );
        } catch {
            return null;
        }
    }

    // ذخیره معلومات
    async function handleSave() {
        if (!userId) {
            notify("حساب کاربری شما شناسایی نشد. دوباره وارد شوید.", "error");
            return;
        }

        if (!fullName.trim()) {
            notify("لطفاً نام و تخلص خود را وارد کنید.", "error");
            return;
        }

        setSaving(true);
        setMessage("");

        let newlyUploadedPath: string | null = null;

        try {
            let avatarUrl: string | null = savedAvatar || null;

            // آپلود عکس تازه
            if (selectedFile) {
                const extension =
                    selectedFile.name.split(".").pop()?.toLowerCase() || "jpg";

                const filePath =
                    `${userId}/avatar-${Date.now()}.${extension}`;

                const { error: uploadError } = await supabase.storage
                    .from("avatars")
                    .upload(filePath, selectedFile, {
                        cacheControl: "3600",
                        upsert: false,
                        contentType: selectedFile.type,
                    });

                if (uploadError) throw uploadError;

                newlyUploadedPath = filePath;

                const { data } = supabase.storage
                    .from("avatars")
                    .getPublicUrl(filePath);

                avatarUrl = data.publicUrl;
            }

            if (avatarRemoved) {
                avatarUrl = null;
            }

            // ذخیره پروفایل در جدول
            const { error: saveError } = await supabase
                .from("profiles")
                .upsert(
                    {
                        id: userId,
                        full_name: fullName.trim(),
                        baby_name: babyName.trim() || null,
                        avatar_url: avatarUrl,
                        updated_at: new Date().toISOString(),
                    },
                    { onConflict: "id" }
                );

            if (saveError) throw saveError;

            // حذف عکس قبلی بعد از ذخیره موفق
            if (savedAvatar && savedAvatar !== avatarUrl) {
                const oldPath = getStoragePath(savedAvatar);

                if (oldPath) {
                    const { error: removeError } = await supabase.storage
                        .from("avatars")
                        .remove([oldPath]);

                    if (removeError) {
                        console.warn("Old avatar cleanup failed:", removeError);
                    }
                }
            }

            setSavedAvatar(avatarUrl || "");
            setAvatar(avatarUrl || "");
            setSelectedFile(null);
            setAvatarRemoved(false);

            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }

            notify("معلومات حساب شما با موفقیت ذخیره شد.", "success");
        } catch (error) {
            console.error("Saving profile error:", error);

            // پاک‌سازی عکس تازه در صورت ناکامی ذخیره
            if (newlyUploadedPath) {
                await supabase.storage
                    .from("avatars")
                    .remove([newlyUploadedPath]);
            }

            notify(
                error instanceof Error
                    ? `ذخیره معلومات موفق نشد: ${error.message}`
                    : "ذخیره معلومات موفق نشد. دوباره تلاش کنید.",
                "error"
            );
        } finally {
            setSaving(false);
        }
    }

    // لغو تغییر عکس
    function cancelAvatarChange() {
        setAvatar(savedAvatar);
        setSelectedFile(null);
        setAvatarRemoved(false);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }

        notify("تغییر عکس لغو شد.", "success");
    }

    if (loading) {
        return (
            <div
                dir="rtl"
                className="flex min-h-[65vh] items-center justify-center bg-[#FBF9F6]"
            >
                <div className="flex flex-col items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#AFA0C8]/20">
                        <Loader2
                            size={30}
                            className="animate-spin text-[#62527A]"
                        />
                    </div>
                    <p className="text-sm font-medium text-[#62527A]">
                        در حال دریافت معلومات حساب...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <main
            dir="rtl"
            className="mx-auto w-full max-w-5xl space-y-6 bg-[#FBF9F6] pb-12"
        >
            {/* Header */}
            <header className="rounded-[26px] border border-[#AFA0C8]/25 bg-white p-6 sm:p-8">
                <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#AFA0C8]/20 text-[#62527A]">
                        <Settings2 size={23} />
                    </div>

                    <div>
                        <div className="mb-1 text-xs font-semibold text-[#62527A]">
                            حساب کاربری
                        </div>

                        <h1 className="text-2xl font-bold text-[#302B36] sm:text-3xl">
                            تنظیمات حساب
                        </h1>
                    </div>
                </div>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-[#62527A]">
                    معلومات شخصی، عکس پروفایل و مشخصات طفل خود را مدیریت کنید.
                    تغییرات شما در حساب مادر ذخیره می‌شود.
                </p>
            </header>

            {/* پیام */}
            {message && (
                <div
                    role="status"
                    className={`flex items-start gap-3 rounded-2xl border p-4 text-sm leading-6 ${messageType === "success"
                            ? "border-[#9EB7A5]/60 bg-[#9EB7A5]/15 text-[#425D4B]"
                            : "border-red-200 bg-red-50 text-red-700"
                        }`}
                >
                    {messageType === "success" ? (
                        <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
                    ) : (
                        <AlertCircle size={20} className="mt-0.5 shrink-0" />
                    )}
                    <p>{message}</p>
                </div>
            )}

            {/* Profile */}
            <section className="overflow-hidden rounded-[26px] border border-[#AFA0C8]/25 bg-white">
                <div className="h-2 bg-[#62527A]" />

                <div className="p-5 sm:p-8">
                    <div className="flex flex-col items-center gap-5 sm:flex-row">
                        <div className="relative">
                            <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-[28px] border-4 border-[#FBF9F6] bg-[#FBF9F6] sm:h-32 sm:w-32">
                                {avatar ? (
                                    <img
                                        src={avatar}
                                        alt="عکس پروفایل مادر"
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <UserRound
                                        size={48}
                                        strokeWidth={1.4}
                                        className="text-[#AFA0C8]"
                                    />
                                )}
                            </div>

                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                aria-label="انتخاب عکس"
                                className="absolute -bottom-2 -left-2 flex h-10 w-10 items-center justify-center rounded-xl border-4 border-white bg-[#62527A] text-white transition hover:bg-[#302B36]"
                            >
                                <Camera size={17} />
                            </button>

                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handleImage}
                                className="hidden"
                            />
                        </div>

                        <div className="min-w-0 flex-1 text-center sm:text-right">
                            <p className="text-xs font-medium text-[#AFA0C8]">
                                پروفایل مادر
                            </p>

                            <h2 className="mt-2 break-words text-xl font-bold text-[#302B36]">
                                {fullName || "نام مادر"}
                            </h2>

                            <p
                                dir="ltr"
                                className="mt-2 truncate text-sm text-[#62527A] sm:text-right"
                            >
                                {email || "ایمیل ثبت نشده"}
                            </p>

                            <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
                                <button
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                    className="inline-flex items-center gap-2 rounded-xl bg-[#62527A] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#302B36]"
                                >
                                    <ImagePlus size={16} />
                                    تغییر عکس
                                </button>

                                {avatar && (
                                    <button
                                        type="button"
                                        onClick={removeAvatar}
                                        className="inline-flex items-center gap-2 rounded-xl border border-[#AFA0C8]/40 bg-[#FBF9F6] px-4 py-2.5 text-xs font-semibold text-[#62527A] transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                                    >
                                        <Trash2 size={15} />
                                        حذف عکس
                                    </button>
                                )}

                                {(selectedFile || avatarRemoved) && (
                                    <button
                                        type="button"
                                        onClick={cancelAvatarChange}
                                        className="inline-flex items-center gap-2 rounded-xl border border-[#AFA0C8]/40 px-4 py-2.5 text-xs font-semibold text-[#62527A] transition hover:bg-[#AFA0C8]/10"
                                    >
                                        <RefreshCw size={15} />
                                        لغو تغییر
                                    </button>
                                )}
                            </div>

                            <p className="mt-3 text-[11px] leading-6 text-[#8B8295]">
                                JPG، PNG یا WEBP؛ حداکثر حجم ۵ مگابایت.
                            </p>
                        </div>

                        <div className="hidden h-12 w-12 items-center justify-center rounded-2xl bg-[#9EB7A5]/20 text-[#62527A] sm:flex">
                            <ShieldCheck size={23} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Mother information */}
            <section className="rounded-[26px] border border-[#AFA0C8]/25 bg-white p-5 sm:p-8">
                <div className="mb-7 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#AFA0C8]/20 text-[#62527A]">
                        <UserRound size={21} />
                    </div>

                    <div>
                        <h2 className="font-bold text-[#302B36]">
                            معلومات شخصی مادر
                        </h2>
                        <p className="mt-1 text-xs text-[#62527A]">
                            نام و معلومات حساب خود را تنظیم کنید.
                        </p>
                    </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                    <div>
                        <label
                            htmlFor="fullName"
                            className="mb-2 block text-sm font-semibold text-[#302B36]"
                        >
                            نام و تخلص مادر
                        </label>

                        <div className="relative">
                            <UserRound
                                size={18}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#AFA0C8]"
                            />

                            <input
                                id="fullName"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                placeholder="نام و تخلص خود را وارد کنید"
                                autoComplete="name"
                                className="w-full rounded-xl border border-[#AFA0C8]/40 bg-[#FBF9F6] py-3.5 pr-11 pl-4 text-sm text-[#302B36] outline-none transition placeholder:text-[#AFA0C8] focus:border-[#62527A] focus:ring-2 focus:ring-[#AFA0C8]/20"
                            />
                        </div>
                    </div>

                    <div>
                        <label
                            htmlFor="email"
                            className="mb-2 block text-sm font-semibold text-[#302B36]"
                        >
                            آدرس ایمیل
                        </label>

                        <div className="relative">
                            <Mail
                                size={18}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#AFA0C8]"
                            />

                            <input
                                id="email"
                                type="email"
                                value={email}
                                readOnly
                                dir="ltr"
                                className="w-full cursor-not-allowed rounded-xl border border-[#AFA0C8]/30 bg-[#FBF9F6] py-3.5 pl-4 pr-11 text-left text-sm text-[#62527A] outline-none"
                            />
                        </div>

                        <p className="mt-2 flex items-center gap-1.5 text-xs text-[#62527A]">
                            <LockKeyhole size={13} />
                            ایمیل از معلومات ثبت‌نام دریافت می‌شود.
                        </p>
                    </div>
                </div>
            </section>

            {/* Baby information */}
            <section className="rounded-[26px] border border-[#AFA0C8]/25 bg-white p-5 sm:p-8">
                <div className="mb-7 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#9EB7A5]/25 text-[#62527A]">
                        <Baby size={22} />
                    </div>

                    <div>
                        <h2 className="font-bold text-[#302B36]">
                            معلومات طفل
                        </h2>
                        <p className="mt-1 text-xs text-[#62527A]">
                            نام طفل خود را ثبت کنید.
                        </p>
                    </div>
                </div>

                <div className="rounded-2xl bg-[#FBF9F6] p-4 sm:p-5">
                    <div className="mb-4 flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#AFA0C8]/20 text-[#62527A]">
                            <Heart size={19} />
                        </div>

                        <div>
                            <p className="text-sm font-semibold text-[#302B36]">
                                نام کوچک طفل
                            </p>
                            <p className="mt-1 text-xs text-[#62527A]">
                                این بخش اختیاری است.
                            </p>
                        </div>
                    </div>

                    <input
                        value={babyName}
                        onChange={(e) => setBabyName(e.target.value)}
                        placeholder="نام طفل خود را وارد کنید"
                        className="w-full rounded-xl border border-[#AFA0C8]/40 bg-white px-4 py-3.5 text-sm text-[#302B36] outline-none transition placeholder:text-[#AFA0C8] focus:border-[#62527A] focus:ring-2 focus:ring-[#AFA0C8]/20"
                    />
                </div>
            </section>

            {/* Security note */}
            <section className="flex items-start gap-3 rounded-2xl border border-[#9EB7A5]/40 bg-[#9EB7A5]/10 p-4 sm:p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#9EB7A5]/25 text-[#62527A]">
                    <ShieldCheck size={21} />
                </div>

                <div>
                    <h3 className="text-sm font-bold text-[#302B36]">
                        حفاظت از معلومات حساب
                    </h3>
                    <p className="mt-1 text-xs leading-6 text-[#62527A]">
                        معلومات شما در پروفایل حساب‌تان ذخیره می‌شود.
                        برای محافظت بهتر، دسترسی جدول و ذخیره‌سازی عکس‌ها باید
                        با پالیسی‌های امنیتی Supabase تنظیم شده باشد.
                    </p>
                </div>
            </section>

            {/* Save */}
            <section className="rounded-[26px] border border-[#AFA0C8]/25 bg-white p-5 sm:p-7">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h3 className="text-sm font-bold text-[#302B36]">
                            ذخیره تغییرات
                        </h3>
                        <p className="mt-1 text-xs leading-6 text-[#62527A]">
                            برای ثبت معلومات تازه، دکمه ذخیره را فشار دهید.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handleSave}
                        disabled={saving || !userId}
                        className="inline-flex min-w-[175px] items-center justify-center gap-2 rounded-xl bg-[#62527A] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#302B36] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {saving ? (
                            <>
                                <Loader2 size={18} className="animate-spin" />
                                در حال ذخیره...
                            </>
                        ) : (
                            <>
                                <Save size={18} />
                                ذخیره تغییرات
                            </>
                        )}
                    </button>
                </div>
            </section>

            {/* Footer */}
            <div className="flex items-center justify-center gap-2 pb-2 text-xs text-[#62527A]">
                <Heart size={13} className="text-[#9EB7A5]" />
                مادر؛ همراه شما در مسیر مراقبت و آگاهی
            </div>
        </main>
    );
}
