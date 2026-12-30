import { Hero } from "./components/Hero";
import { Diagnostic } from "./components/Diagnostic";
import { LearningPillars } from "./components/LearningPillars";
import { CurriculumContent } from "./components/CurriculumContent";
import { MentorBio } from "./components/MentorBio";
import { Testimonials } from "./components/Testimonials";
import { Offer } from "./components/Offer";
import { FAQ } from "./components/FAQ";
import { BottomCTA } from "./components/BottomCTA";
import { ClosedRegistrations } from "./components/ClosedRegistrations";
import { INSCRICOES_ABERTAS } from "./config";

export default function MentoriaPage() {
    if (!INSCRICOES_ABERTAS) {
        return <ClosedRegistrations />;
    }

    return (
        <main>
            <Hero />
            <Diagnostic />
            <LearningPillars />
            <CurriculumContent />
            <MentorBio />
            <Testimonials />
            <Offer />
            <FAQ />
            <BottomCTA />
        </main>
    );
}
