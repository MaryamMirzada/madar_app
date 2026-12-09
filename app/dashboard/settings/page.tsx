
"use client";

import { useRef, useState } from "react";
import {
    Camera,
    UserRound,
    Mail,
    Baby,
    Save,
    ImagePlus,
    Heart,
    ShieldCheck,
} from "lucide-react";

export default function SettingsPage() {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [fullName, setFullName] = useState("نام مادر");
    const [babyName, setBabyName] = useState("");
    const [email] = useState("mother@example.com");
    const [avatar, setAvatar] = useState("");

    function handleImage(event: React.ChangeEvent<HTMLInputElement>) {
        const file = event.target.files?.[0];

        if (file) {
            setAvatar(URL.createObjectURL(file));
        }
    }

    return (
        <div dir="rtl" className="mx-auto max-w-5xl space-y-8 pb-10">

            {/* Heading */}
            <div>
                <div className="mb-3 flex items-center gap-2 text-sm font-medium text-[#62527A]">
                    <UserRound size={18} />
                    حساب کاربری
                </div>

                <h1 className="text-2xl font-bold text-[#302B36] sm:text-3xl">
                    تنظیمات حساب
                </h1>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-[#62527A]">
                    معلومات شخصی خود را مدیریت کنید و پروفایل خود را مطابق
                    خواست‌تان تنظیم نمایید.
                </p>
            </div>

            {/* Profile card */}
            <section className="overflow-hidden rounded-3xl border border-[#AFA0C8]/30 bg-white shadow-sm">
                <div className="h-28 bg-gradient-to-l from-[#62527A] via-[#AFA0C8] to-[#9EB7A5]" />

                <div className="px-5 pb-7 sm:px-8">
                    <div className="-mt-14 flex flex-col items-center gap-4 sm:flex-row sm:items-end">
                        <div className="relative">
                            <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-[#FBF9F6] shadow-md">
                                {avatar ? (
                                    <img
                                        src={avatar}
                                        alt="عکس مادر"
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <UserRound size={48} className="text-[#AFA0C8]" />
                                )}
                            </div>

                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="absolute bottom-1 left-1 flex h-9 w-9 items-center justify-center rounded-full bg-[#62527A] text-white shadow-md transition hover:bg-[#302B36]"
                                aria-label="انتخاب عکس"
                            >
                                <Camera size={17} />
                            </button>

                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                onChange={handleImage}
                                className="hidden"
                            />
                        </div>

                        <div className="pb-2 text-center sm:text-right">
                            <h2 className="text-lg font-bold text-[#302B36]">
                                {fullName || "نام مادر"}
                            </h2>
                            <p className="mt-1 text-sm text-[#62527A]">
                                پروفایل شخصی مادر
                            </p>
                        </div>

                        <div className="pb-3 sm:mr-auto">
                            <span className="inline-flex items-center gap-2 rounded-full bg-[#9EB7A5]/20 px-3 py-2 text-xs font-medium text-[#62527A]">
                                <ShieldCheck size={15} />
                                حساب کاربری من
                            </span>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="mt-5 flex items-center gap-2 text-sm font-medium text-[#62527A] transition hover:text-[#302B36]"
                    >
                        <ImagePlus size={17} />
                        تغییر عکس پروفایل
                    </button>
                </div>
            </section>

            {/* Mother information */}
            <section className="rounded-3xl border border-[#AFA0C8]/30 bg-white p-5 shadow-sm sm:p-8">
                <div className="mb-7 flex items-center gap-3">
                    <div className="rounded-2xl bg-[#AFA0C8]/20 p-3 text-[#62527A]">
                        <UserRound size={22} />
                    </div>

                    <div>
                        <h2 className="font-bold text-[#302B36]">
                            معلومات شخصی
                        </h2>
                        <p className="mt-1 text-xs text-[#62527A]">
                            معلومات پروفایل خود را تنظیم کنید.
                        </p>
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-[#302B36]">
                            نام و تخلص مادر
                        </label>

                        <div className="relative">
                            <UserRound
                                size={18}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#AFA0C8]"
                            />
                            <input
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                placeholder="نام خود را وارد کنید"
                                className="w-full rounded-xl border border-[#AFA0C8]/40 bg-[#FBF9F6] py-3.5 pr-11 pl-4 text-sm text-[#302B36] outline-none transition focus:border-[#62527A] focus:ring-2 focus:ring-[#AFA0C8]/20"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-[#302B36]">
                            آدرس ایمیل
                        </label>

                        <div className="relative">
                            <Mail
                                size={18}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#AFA0C8]"
                            />
                            <input
                                type="email"
                                value={email}
                                readOnly
                                className="w-full cursor-not-allowed rounded-xl border border-[#AFA0C8]/30 bg-gray-50 py-3.5 pr-11 pl-4 text-sm text-gray-500 outline-none"
                            />
                        </div>

                        <p className="mt-2 text-xs text-[#62527A]">
                            ایمیل حساب شما در این بخش قابل تغییر نیست.
                        </p>
                    </div>
                </div>
            </section>

            {/* Baby information */}
            <section className="rounded-3xl border border-[#AFA0C8]/30 bg-white p-5 shadow-sm sm:p-8">
                <div className="mb-7 flex items-center gap-3">
                    <div className="rounded-2xl bg-[#9EB7A5]/25 p-3 text-[#62527A]">
                        <Baby size={23} />
                    </div>

                    <div>
                        <h2 className="font-bold text-[#302B36]">
                            معلومات طفل
                        </h2>
                        <p className="mt-1 text-xs text-[#62527A]">
                            نام طفل خود را انتخاب و ثبت کنید.
                        </p>
                    </div>
                </div>

                <div className="rounded-2xl bg-[#FBF9F6] p-4 sm:p-5">
                    <div className="mb-4 flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#AFA0C8]/20 text-[#62527A]">
                            <Heart size={21} />
                        </div>

                        <div>
                            <p className="font-semibold text-[#302B36]">
                                نام کوچک فرزند شما
                            </p>
                            <p className="mt-1 text-xs text-[#62527A]">
                                می‌توانید هر زمان نام طفل را تغییر دهید.
                            </p>
                        </div>
                    </div>

                    <input
                        value={babyName}
                        onChange={(e) => setBabyName(e.target.value)}
                        placeholder="مثلاً: مریم، احمد، فاطمه..."
                        className="w-full rounded-xl border border-[#AFA0C8]/40 bg-white px-4 py-3.5 text-sm text-[#302B36] outline-none transition focus:border-[#62527A] focus:ring-2 focus:ring-[#AFA0C8]/20"
                    />
                </div>
            </section>

            {/* Save button */}
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-6 text-[#62527A]">
                    معلومات خود را بررسی کرده و تغییرات را ذخیره نمایید.
                </p>

                <button
                    type="button"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#62527A] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#302B36]"
                >
                    <Save size={18} />
                    ذخیره تغییرات
                </button>
            </div>
        </div>
    );
}
