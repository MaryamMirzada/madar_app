
import EducationCTA from "@/components/health-education/EducationCTA";
import EducationHero from "@/components/health-education/EducationHero";
import VideoLearningCenter from "@/components/health-education/VideoLearningCenter";


export default function HealthEducationPage() {
    return (
        <main className="min-h-screen bg-[#FBF9F6]">
            <EducationHero />
            <VideoLearningCenter />
            <EducationCTA/>
        </main>
    );
}
