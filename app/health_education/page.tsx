
import EducationHero from "@/components/health-education/EducationHero";
import EducationCategories from "@/components/health-education/EducationCategories";

export const metadata = {
    title: "آموزش صحت",
    description: "آموزش‌های صحی مادر و کودک؛ از دوران بارداری تا مراقبت از نوزاد",
};

export default function HealthEducationPage() {
    return (
        <main>
            <EducationHero />
            <EducationCategories />
        </main>
    );
}
