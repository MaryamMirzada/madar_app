
import {
    Heart,
    Baby,
    MessageCircle,
} from "lucide-react";

const journeyItems = [
    {
        id: 1,
        title: "دوران بارداری",
        description:
            "با تغییرات هر مرحله و مراقبت‌های عمومی آشنا شوید.",
        icon: Heart,
        background: "bg-[#F0EBF1]",
        iconBackground: "bg-[#E4DCE9]",
    },
    {
        id: 2,
        title: "پس از تولد طفل",
        description:
            "درباره شیردهی، بهداشت و مراقبت روزانه بیشتر بدانید.",
        icon: Baby,
        background: "bg-[#E9ECE7]",
        iconBackground: "bg-[#DDE3DA]",
    },
    {
        id: 3,
        title: "پرسش‌های شما",
        description:
            "پاسخ آموزشی ساده به پرسش‌های رایج خود پیدا کنید.",
        icon: MessageCircle,
        background: "bg-[#FBF9F6]",
        iconBackground: "bg-[#F0ECF5]",
    },
];

export default function MotherJourney() {
    return (
        <section className="w-full bg-[#FBF9F6] px-5 py-16 sm:px-8 sm:py-20">
            <div className="mx-auto max-w-[1120px]">

                {/* Section Heading */}
                <div
                    dir="rtl"
                    className="mb-9 text-right sm:mb-11"
                >
                    <span className="mb-3 block text-sm font-semibold text-[#82718F]">
                        معلومات قابل فهم
                    </span>

                    <h2 className="
                        text-2xl font-extrabold leading-[1.7]
                        text-[#302B36]
                        sm:text-3xl
                    ">
                        در هر مرحله، یک قدم آگاه‌تر
                    </h2>
                </div>

                {/* Cards */}
                <div
                    dir="rtl"
                    className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4"
                >
                    {journeyItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <article
                                key={item.id}
                                className={`
                                    group flex min-h-[182px]
                                    flex-col rounded-[20px]
                                    border border-[#302B36]/[0.07]
                                    p-6 sm:p-7
                                    ${item.background}
                                    transition-all duration-300
                                    hover:-translate-y-1
                                    hover:shadow-[0_12px_30px_rgba(48,43,54,0.06)]
                                `}
                            >
                                {/* Icon */}
                                <div className="mb-5 flex justify-start">
                                    <div className={`
                                        flex h-10 w-10
                                        items-center justify-center
                                        rounded-xl
                                        ${item.iconBackground}
                                    `}>
                                        <Icon
                                            size={19}
                                            strokeWidth={1.8}
                                            className="text-[#62527A]"
                                        />
                                    </div>
                                </div>

                                {/* Text */}
                                <h3 className="mb-2 text-base font-bold text-[#302B36]">
                                    {item.title}
                                </h3>

                                <p className="
                                    max-w-[300px]
                                    text-sm leading-[2]
                                    text-[#77717C]
                                ">
                                    {item.description}
                                </p>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
