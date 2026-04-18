import { useEffect, useState } from "react";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { IntakeForm } from "@/components/IntakeForm";
import { Results } from "@/components/Results";
import type { Profile } from "@/lib/careerEngine";

type View = "home" | "form" | "results";

const Index = () => {
  const [view, setView] = useState<View>("home");
  const [profile, setProfile] = useState<Profile | null>(null);

  // SEO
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
      "Free personalized career guidance for students after 12th. Get career suggestions based on stream, marks, interests, skills & confusion level. Govt jobs, courses & roadmaps included."
    );
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [view]);

  if (view === "form") {
    return (
      <IntakeForm
        onBack={() => setView("home")}
        onSubmit={(p) => {
          setProfile(p);
          setView("results");
        }}
      />
    );
  }

  if (view === "results" && profile) {
    return <Results profile={profile} onRestart={() => setView("form")} />;
  }

  return (
    <main>
      <Hero onStart={() => setView("form")} />
      <HowItWorks />

      {/* Career preview strip */}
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

      {/* Why us */}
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
              We know career counselling in India often pushes only IIT, NEET, or "safe" govt jobs.
              We do better — by listening to your interests, skills, and even your confusion, then
              showing realistic, motivating options across streams.
            </p>
          </div>
          <ul className="space-y-4">
            {[
              { t: "Confusion-aware guidance", b: "Higher confusion? We give simpler, clearer next steps." },
              { t: "Marks-realistic paths", b: "Low marks aren't a dead end — we show paths that work." },
              { t: "Government job ready", b: "UPSC, SSC, Banking, Defense, KVS — all mapped out." },
              { t: "Dream career roadmap", b: "Tell us your dream — we'll show you how to get there." },
            ].map((f) => (
              <li key={f.t} className="rounded-2xl bg-gradient-card p-5 shadow-soft">
                <div className="font-semibold text-primary">{f.t}</div>
                <div className="mt-1 text-sm text-muted-foreground">{f.b}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="container pb-24">
        <div className="overflow-hidden rounded-[2rem] bg-gradient-warm p-10 text-center shadow-elegant md:p-16">
          <h2 className="font-serif text-4xl font-semibold text-primary md:text-5xl">
            Ready to find your path?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-primary/80">
            Two minutes. No signup. A clear, motivating direction by the end.
          </p>
          <button
            onClick={() => setView("form")}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground transition-transform hover:scale-[1.02] shadow-elegant"
          >
            Start my career assessment →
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
