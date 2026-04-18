import { useState } from "react";
import { RotateCcw, TrendingUp, IndianRupee, GraduationCap, Briefcase, Map, Sparkles, ChevronDown, Download, FolderOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import type { Profile, CareerMatch } from "@/lib/careerEngine";
import { recommendCareers, motivationalMessage } from "@/lib/careerEngine";
import { generateCareerPDF } from "@/lib/generatePDF";
import { CareerChat } from "@/components/CareerChat";

interface ResultsProps {
  profile: Profile;
  assessmentId: string | null;
  onRestart: () => void;
}

export const Results = ({ profile, assessmentId, onRestart }: ResultsProps) => {
  const matches = recommendCareers(profile);
  const message = motivationalMessage(profile);
  const [expanded, setExpanded] = useState<string>(matches[0]?.title ?? "");
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      generateCareerPDF(profile, matches, message);
      toast.success("PDF downloaded!");
    } catch (e) {
      console.error(e);
      toast.error("PDF generation failed");
    } finally {
      setTimeout(() => setDownloading(false), 800);
    }
  };

  return (
    <section className="min-h-screen bg-gradient-soft py-12 md:py-20">
      <div className="container max-w-5xl">
        {/* Header */}
        <div className="mb-10 flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">
              Your career report
            </div>
            <h1 className="font-serif text-4xl font-semibold text-primary md:text-5xl">
              {profile.name}'s Path Forward
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button onClick={handleDownload} disabled={downloading} className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90">
              <Download className="mr-2 h-4 w-4" />
              {downloading ? "Generating..." : "Download PDF"}
            </Button>
            <Link to="/history">
              <Button variant="outline" className="rounded-full">
                <FolderOpen className="mr-2 h-4 w-4" />
                My reports
              </Button>
            </Link>
            <Button variant="ghost" onClick={onRestart} className="rounded-full">
              <RotateCcw className="mr-2 h-4 w-4" />
              Start over
            </Button>
          </div>
        </div>

        {/* Motivational card */}
        <div className="mb-12 overflow-hidden rounded-3xl bg-gradient-hero p-8 text-primary-foreground shadow-elegant md:p-12 animate-fade-up">
          <Sparkles className="mb-4 h-8 w-8 text-accent" />
          <h2 className="font-serif text-2xl font-semibold leading-snug md:text-3xl">
            {message.title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/85">
            {message.body}
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-xs">
            <Badge>{profile.stream}</Badge>
            <Badge>{profile.marks}% marks</Badge>
            <Badge>Confusion {profile.confusion}/10</Badge>
            {profile.interests.slice(0, 3).map((i) => <Badge key={i}>{i}</Badge>)}
          </div>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent/20 px-4 py-2 text-xs font-medium text-accent">
            💬 Tap the chat button to talk with our AI counsellor about your results
          </div>
        </div>

        {/* Top matches */}
        <h2 className="mb-6 font-serif text-2xl font-semibold text-primary md:text-3xl">
          Top {matches.length} career matches for you
        </h2>

        <div className="space-y-4">
          {matches.map((c, idx) => (
            <CareerCard
              key={c.title}
              career={c}
              rank={idx + 1}
              expanded={expanded === c.title}
              onToggle={() => setExpanded(expanded === c.title ? "" : c.title)}
            />
          ))}
        </div>

        <div className="mt-16 rounded-3xl border border-border bg-card p-8 text-center shadow-soft">
          <h3 className="font-serif text-2xl font-semibold text-primary">Remember</h3>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            These are starting points, not life sentences. Talk to people in these fields,
            try short courses, and trust that clarity comes from action — not just thinking.
          </p>
          <Button onClick={onRestart} className="mt-6 rounded-full">
            Explore another path
          </Button>
        </div>
      </div>

      {/* Floating AI chat */}
      <CareerChat profile={profile} topMatch={matches[0]} assessmentId={assessmentId} />
    </section>
  );
};

const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="rounded-full bg-primary-foreground/15 px-3 py-1 backdrop-blur-sm">
    {children}
  </span>
);

interface CareerCardProps {
  career: CareerMatch;
  rank: number;
  expanded: boolean;
  onToggle: () => void;
}

const CareerCard = ({ career, rank, expanded, onToggle }: CareerCardProps) => {
  const matchColor =
    career.match >= 80 ? "text-success" :
    career.match >= 65 ? "text-accent" : "text-muted-foreground";

  return (
    <div
      className={cn(
        "overflow-hidden rounded-3xl border-2 bg-card transition-all duration-500 animate-fade-up",
        expanded ? "border-accent shadow-elegant" : "border-border shadow-soft hover:border-primary/20"
      )}
      style={{ animationDelay: `${rank * 0.05}s` }}
    >
      <button
        onClick={onToggle}
        className="flex w-full items-start gap-4 p-6 text-left md:p-8"
      >
        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-primary/5 font-serif text-xl font-semibold text-primary">
          {rank}
        </div>
        <div className="flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-serif text-2xl font-semibold text-primary">{career.title}</h3>
            <div className={cn("flex items-baseline gap-1 font-serif text-2xl font-semibold", matchColor)}>
              {career.match}<span className="text-sm">% match</span>
            </div>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{career.description}</p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5"><TrendingUp className="h-3.5 w-3.5" /> {career.growth}</span>
            <span className="flex items-center gap-1.5"><IndianRupee className="h-3.5 w-3.5" /> {career.avgSalary}</span>
          </div>
        </div>
        <ChevronDown className={cn("h-5 w-5 flex-shrink-0 text-muted-foreground transition-transform", expanded && "rotate-180")} />
      </button>

      {expanded && (
        <div className="border-t border-border bg-gradient-soft p-6 md:p-8 animate-fade-in">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <div className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-accent">
                <GraduationCap className="h-4 w-4" /> Courses to take
              </div>
              <div className="space-y-3">
                {career.courses.map((course) => (
                  <div key={course.name} className="rounded-xl bg-card p-4 shadow-soft">
                    <div className="font-semibold text-foreground">{course.name}</div>
                    <div className="mt-1 text-xs text-accent">{course.duration}</div>
                    <div className="mt-1 text-sm text-muted-foreground">{course.scope}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-accent">
                <Map className="h-4 w-4" /> Step-by-step roadmap
              </div>
              <ol className="space-y-3">
                {career.roadmap.map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                      {i + 1}
                    </div>
                    <div className="text-sm text-foreground">{step}</div>
                  </li>
                ))}
              </ol>

              {career.govtJobs && career.govtJobs.length > 0 && (
                <div className="mt-6">
                  <div className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-accent">
                    <Briefcase className="h-4 w-4" /> Govt job options
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {career.govtJobs.map((j) => (
                      <span key={j} className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent-foreground">
                        {j}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
