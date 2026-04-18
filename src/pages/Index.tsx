import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { IntakeForm } from "@/components/IntakeForm";
import { Results } from "@/components/Results";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { recommendCareers } from "@/lib/careerEngine";
import { toast } from "sonner";
import type { Profile } from "@/lib/careerEngine";

type View = "home" | "form" | "results";

const Index = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [view, setView] = useState<View>("home");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [assessmentId, setAssessmentId] = useState<string | null>(null);

  useEffect(() => {
    document.title = "PathFinder — Career Guidance for Indian Students After 12th";
    const meta = document.querySelector('meta[name="description"]') ?? (() => {
      const m = document.createElement("meta");
      m.setAttribute("name", "description");
      document.head.appendChild(m);
      return m;
    })();
    meta.setAttribute(
      "content",
      "Free personalized career guidance for students after 12th. AI counsellor, PDF reports, and govt job roadmaps based on your stream, marks, interests & skills."
    );
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [view]);

  const requireAuthOrStart = () => {
    if (authLoading) return;
    if (!user) {
      navigate("/auth");
      return;
    }
    setView("form");
  };

  const handleSubmit = async (p: Profile) => {
    if (!user) {
      navigate("/auth");
      return;
    }
    const matches = recommendCareers(p);
    setProfile(p);

    // Save to DB
    const { data, error } = await supabase
      .from("assessments")
      .insert({
        user_id: user.id,
        name: p.name,
        stream: p.stream,
        marks: p.marks,
        confusion: p.confusion,
        interests: p.interests,
        skills: p.skills,
        dream: p.dream,
        matches: matches as any,
      })
      .select("id")
      .single();

    if (error) {
      toast.error("Couldn't save your report — showing it anyway.");
    } else {
      setAssessmentId(data.id);
    }
    setView("results");
  };

  if (view === "form") {
    return (
      <IntakeForm onBack={() => setView("home")} onSubmit={handleSubmit} />
    );
  }

  if (view === "results" && profile) {
    return (
      <Results
        profile={profile}
        assessmentId={assessmentId}
        onRestart={() => { setAssessmentId(null); setView("form"); }}
      />
    );
  }

  return (
    <main>
      <Hero onStart={requireAuthOrStart} />
      <HowItWorks />

      <section id="careers" className="bg-primary py-20 text-primary-foreground">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
              12+ Career Paths
            </div>
            <h2 className="font-serif text-4xl font-semibold md:text-5xl">
              From <em className="italic text-accent">Software Engineer</em> to <em className="italic text-accent">IAS Officer</em>.
            </h2>
            <p className="mt-4 text-primary-foreground/80">
              Every path includes courses, exams, government job options, salary range, and a clear roadmap.
            </p>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {[
              "Software Engineer", "Doctor (MBBS)", "Chartered Accountant", "UPSC / IAS",
              "Designer", "Lawyer", "Banking & SSC", "Digital Marketer",
              "Defense (NDA)", "Teacher / Professor", "Psychologist", "Hotel Management",
            ].map((c) => (
              <span key={c} className="rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-5 py-2.5 text-sm font-medium backdrop-blur-sm">
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="why" className="container py-24">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <div className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
              Why PathFinder
            </div>
            <h2 className="font-serif text-4xl font-semibold text-primary md:text-5xl">
              Built for the <em className="italic">real</em> Indian student.
            </h2>
            <p className="mt-5 text-muted-foreground">
              We don't just push IIT or NEET. We listen to your interests, skills, and even your
              confusion — then give you a clear, motivating path with an AI counsellor and a
              downloadable PDF report.
            </p>
          </div>
          <ul className="space-y-4">
            {[
              { t: "AI career counsellor", b: "Chat anytime — get answers tuned to your profile." },
              { t: "Downloadable PDF report", b: "Share with parents, mentors, or save for later." },
              { t: "Saved history", b: "Take it again as your interests evolve." },
              { t: "Dream career roadmap", b: "Step-by-step guidance to reach what you want." },
            ].map((f) => (
              <li key={f.t} className="rounded-2xl bg-gradient-card p-5 shadow-soft">
                <div className="font-semibold text-primary">{f.t}</div>
                <div className="mt-1 text-sm text-muted-foreground">{f.b}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container pb-24">
        <div className="overflow-hidden rounded-[2rem] bg-gradient-warm p-10 text-center shadow-elegant md:p-16">
          <h2 className="font-serif text-4xl font-semibold text-primary md:text-5xl">
            Ready to find your path?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-primary/80">
            Two minutes. Get your PDF report and chat with our AI counsellor.
          </p>
          <button
            onClick={requireAuthOrStart}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground transition-transform hover:scale-[1.02] shadow-elegant"
          >
            {user ? "Start my career assessment" : "Sign up to start"} →
          </button>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        <div className="container">
          PathFinder · Career guidance for India's next generation 🇮🇳
        </div>
      </footer>
    </main>
  );
};

export default Index;
