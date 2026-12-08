
export type EducationVideo = {
    id: string;
    title: string;
    description: string;
    category: string;
    youtubeId: string;
    source: string;
};

export const educationVideos: EducationVideo[] = [
    {
        id: "pregnancy-care",
        title: "مراقبت‌های صحی قبل، هنگام و بعد از بارداری",
        description:
            "آشنایی با اهمیت مراقبت‌های صحی و مراجعه منظم برای بررسی سلامت مادر.",
        category: "pregnancy",
        youtubeId: "gG7hfkpFVb8",
        source: "UNICEF",
    },
    {
        id: "breastfeeding",
        title: "اهمیت شیردهی با شیر مادر",
        description:
            "آشنایی با اهمیت شیر مادر و نقش آن در سلامت و رشد نوزاد.",
        category: "breastfeeding",
        youtubeId: "WwCT07NPdXg",
        source: "UNICEF",
    },
    {
        id: "newborn-care",
        title: "آشنایی با مراقبت‌های اولیه نوزاد",
        description:
            "آموزشی درباره توجه به نیازهای نوزاد و اهمیت مراقبت در روزهای نخست زندگی.",
        category: "newborn",
        youtubeId: "z1ghgcbTkrQ",
        source: "UNICEF",
    },
];

export const educationVideoCategories = [
    { id: "all", title: "همه آموزش‌ها" },
    { id: "pregnancy", title: "دوران بارداری" },
    { id: "birth", title: "ولادت" },
    { id: "postpartum", title: "بعد از ولادت" },
    { id: "nutrition", title: "تغذیه" },
    { id: "breastfeeding", title: "شیردهی" },
    { id: "newborn", title: "مراقبت از نوزاد" },
    { id: "vaccination", title: "واکسیناسیون" },
    { id: "child-health", title: "سلامت کودک" },
];
