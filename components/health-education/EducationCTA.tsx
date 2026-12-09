
import Link from "next/link";
import { HeartPulse, ArrowLeft } from "lucide-react";

export default function EducationCTA() {
    return (
        <section dir="rtl" className="px-5 py-10 sm:px-8">
            <div className="mx-auto max-w-5xl rounded-2xl border border-[#AFA0C8]/30 bg-[#FBF9F6] px-6 py-8 text-center sm:px-10">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#AFA0C8]/20 text-[#62527A]">
                    <HeartPulse size={25} />
                </div>

                <h2 className="text-xl font-bold leading-9 text-[#302B36] sm:text-2xl">
                    برای مراقبت بیشتر از خود و آگاهی صحی بهتر، وارد حساب کاربری خود شوید.
                </h2>

                <p className="mx-auto mt-3 max-w-2xl text-sm leading-8 text-[#62527A]">
                    مادر همراه شماست تا با آگاهی بیشتر، مراقبت بهتری از سلامت خود و فرزندتان داشته باشید.
                </p>

                <Link
                    href="/auth/login"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#62527A] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#302B36]"
                >
                    ورود به حساب کاربری
                    <ArrowLeft size={17} />
                </Link>
            </div>
        </section>
    );
}
