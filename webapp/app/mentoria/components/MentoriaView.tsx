import type { InscricoesStatus } from "@/site.config";
import { Hero } from "./Hero";
import { Diagnostic } from "./Diagnostic";
import { LearningPillars } from "./LearningPillars";
import { CurriculumContent } from "./CurriculumContent";
import { MentorBio } from "./MentorBio";
import { Testimonials } from "./Testimonials";
import { Offer } from "./Offer";
import { FAQ } from "./FAQ";
import { BottomCTA } from "./BottomCTA";
import { STATUS_CONTENT } from "./statusContent";
import { WaitlistDialog } from "./WaitlistDialog";

export function MentoriaView({ status }: { status: InscricoesStatus }) {
    const { waitlist } = STATUS_CONTENT[status];

    return (
        <main>
            <Hero status={status} />
            <Diagnostic />
            <LearningPillars />
            <CurriculumContent />
            <MentorBio />
            <Testimonials />
            <Offer status={status} />
            <FAQ status={status} />
            <BottomCTA status={status} />
            {waitlist && <WaitlistDialog title={waitlist.title} text={waitlist.text} success={waitlist.success} />}
        </main>
    );
}
