import { ClipboardList, Sparkles, Map, Award } from "lucide-react";

const STEPS = [
  {
    icon: ClipboardList,
    title: "Tell us about you",
    body: "Your stream, marks, interests, skills — and how confused you feel. No judgement.",
  },
  {
    icon: Sparkles,
    title: "Smart matching",
    body: "Our engine weighs every signal — including your dream career — to rank careers that truly fit.",
  },
  {
    icon: Map,
    title: "Clear roadmap",
    body: "Step-by-step guidance: courses, exams, timeline, and government job options.",
  },
  {
    icon: Award,
    title: "Stay motivated",
    body: "Even with low marks or high confusion, we show realistic paths and keep you moving.",
  },
];

export const HowItWorks = () => (
  <section id="how" className="container py-24">
    <div className="mx-auto max-w-2xl text-center">
      <div className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
        How it works
      </div>
      <h2 className="text-balance font-serif text-4xl font-semibold text-primary md:text-5xl">
        Four steps from <em className="italic">confused</em> to <em className="italic">clear</em>.
      </h2>
    </div>

    <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {STEPS.map((step, i) => (
        <div
          key={step.title}
          className="group relative rounded-3xl bg-gradient-card p-7 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-elegant"
        >
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/5 text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
            <step.icon className="h-6 w-6" />
          </div>
          <div className="mb-2 font-serif text-sm text-muted-foreground">0{i + 1}</div>
          <h3 className="mb-2 font-serif text-xl font-semibold text-primary">{step.title}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
        </div>
      ))}
    </div>
  </section>
);
