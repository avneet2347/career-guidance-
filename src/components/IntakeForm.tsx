import { useState } from "react";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import type { Profile, Stream, Interest, Skill } from "@/lib/careerEngine";

const STREAMS: { value: Stream; label: string; sub: string }[] = [
  { value: "Science-PCM", label: "Science (PCM)", sub: "Physics, Chemistry, Maths" },
  { value: "Science-PCB", label: "Science (PCB)", sub: "Physics, Chemistry, Biology" },
  { value: "Science-PCMB", label: "Science (PCMB)", sub: "All four — flexible" },
  { value: "Commerce", label: "Commerce", sub: "Accounts, Business, Eco" },
  { value: "Arts", label: "Arts / Humanities", sub: "Pol Sci, History, Psy, etc." },
  { value: "Vocational", label: "Vocational", sub: "Skill-based stream" },
];

const INTERESTS: Interest[] = [
  "Technology", "Medicine", "Business", "Design", "Law",
  "Teaching", "Government", "Media", "Defense", "Sports",
  "Research", "Finance", "Psychology", "Agriculture",
];

const SKILLS: Skill[] = [
  "Math", "Coding", "Communication", "Writing", "Drawing",
  "Leadership", "Analytical", "Memory", "Creativity", "PublicSpeaking",
];

const SKILL_LABELS: Record<Skill, string> = {
  Math: "Mathematics", Coding: "Coding", Communication: "Communication",
  Writing: "Writing", Drawing: "Drawing/Art", Leadership: "Leadership",
  Analytical: "Analytical thinking", Memory: "Memory", Creativity: "Creativity",
  PublicSpeaking: "Public speaking",
};

interface IntakeFormProps {
  onSubmit: (profile: Profile) => void;
  onBack: () => void;
}

export const IntakeForm = ({ onSubmit, onBack }: IntakeFormProps) => {
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [profile, setProfile] = useState<Profile>({
    name: "",
    stream: "Science-PCM",
    marks: 75,
    confusion: 5,
    interests: [],
    skills: [],
    dream: "",
  });

  const TOTAL = 5;

  const toggleInterest = (i: Interest) =>
    setProfile((p) => ({
      ...p,
      interests: p.interests.includes(i)
        ? p.interests.filter((x) => x !== i)
        : p.interests.length >= 5 ? p.interests : [...p.interests, i],
    }));

  const toggleSkill = (s: Skill) =>
    setProfile((p) => ({
      ...p,
      skills: p.skills.includes(s)
        ? p.skills.filter((x) => x !== s)
        : p.skills.length >= 5 ? p.skills : [...p.skills, s],
    }));

  const next = () => setStep((s) => Math.min(TOTAL - 1, s + 1));
  const prev = () => (step === 0 ? onBack() : setStep((s) => s - 1));

  const submit = () => {
    setSubmitting(true);
    setTimeout(() => {
      onSubmit({
        ...profile,
        name: profile.name.trim().slice(0, 50) || "Friend",
        dream: profile.dream.trim().slice(0, 80),
      });
    }, 600);
  };

  const canNext = (() => {
    if (step === 0) return profile.name.trim().length > 0;
    if (step === 3) return profile.interests.length >= 1;
    if (step === 4) return profile.skills.length >= 1;
    return true;
  })();

  return (
    <section className="min-h-screen bg-gradient-soft py-12 md:py-20">
      <div className="container max-w-2xl">
        {/* Progress */}
        <div className="mb-10">
          <div className="mb-3 flex items-center justify-between text-sm">
            <span className="font-medium text-muted-foreground">Step {step + 1} of {TOTAL}</span>
            <span className="font-medium text-primary">{Math.round(((step + 1) / TOTAL) * 100)}%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-gradient-warm transition-all duration-500"
              style={{ width: `${((step + 1) / TOTAL) * 100}%` }}
            />
          </div>
        </div>

        <div className="rounded-3xl bg-card p-8 shadow-elegant md:p-12 animate-fade-in" key={step}>
          {step === 0 && (
            <>
              <h2 className="font-serif text-3xl font-semibold text-primary md:text-4xl">
                Hi! What should we call you?
              </h2>
              <p className="mt-2 text-muted-foreground">And which stream did you choose in 12th?</p>
              <div className="mt-8 space-y-6">
                <div>
                  <Label htmlFor="name">Your first name</Label>
                  <Input
                    id="name"
                    value={profile.name}
                    onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))}
                    placeholder="e.g., Ananya"
                    maxLength={50}
                    className="mt-2 h-12 text-base"
                  />
                </div>
                <div>
                  <Label>Your stream</Label>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {STREAMS.map((s) => (
                      <button
                        key={s.value}
                        type="button"
                        onClick={() => setProfile((p) => ({ ...p, stream: s.value }))}
                        className={cn(
                          "rounded-2xl border-2 p-4 text-left transition-all",
                          profile.stream === s.value
                            ? "border-accent bg-accent-soft"
                            : "border-border bg-background hover:border-primary/30"
                        )}
                      >
                        <div className="font-semibold text-foreground">{s.label}</div>
                        <div className="text-xs text-muted-foreground">{s.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <h2 className="font-serif text-3xl font-semibold text-primary md:text-4xl">
                What's your 12th percentage?
              </h2>
              <p className="mt-2 text-muted-foreground">Be honest — every score has good options.</p>
              <div className="mt-12">
                <div className="mb-6 text-center">
                  <div className="font-serif text-7xl font-semibold text-primary">
                    {profile.marks}<span className="text-3xl text-muted-foreground">%</span>
                  </div>
                </div>
                <Slider
                  value={[profile.marks]}
                  onValueChange={(v) => setProfile((p) => ({ ...p, marks: v[0] }))}
                  min={30} max={100} step={1}
                />
                <div className="mt-3 flex justify-between text-xs text-muted-foreground">
                  <span>30%</span><span>100%</span>
                </div>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h2 className="font-serif text-3xl font-semibold text-primary md:text-4xl">
                How confused do you feel right now?
              </h2>
              <p className="mt-2 text-muted-foreground">It's okay — most students rate themselves 6 or above.</p>
              <div className="mt-12">
                <div className="mb-6 text-center">
                  <div className="font-serif text-7xl font-semibold text-primary">
                    {profile.confusion}<span className="text-3xl text-muted-foreground">/10</span>
                  </div>
                  <div className="mt-2 text-sm font-medium text-accent">
                    {profile.confusion <= 3 ? "🎯 Pretty clear" :
                     profile.confusion <= 6 ? "🤔 Some doubts" :
                     profile.confusion <= 8 ? "😰 Quite confused" : "🆘 Totally lost"}
                  </div>
                </div>
                <Slider
                  value={[profile.confusion]}
                  onValueChange={(v) => setProfile((p) => ({ ...p, confusion: v[0] }))}
                  min={1} max={10} step={1}
                />
                <div className="mt-3 flex justify-between text-xs text-muted-foreground">
                  <span>I know my path</span><span>I'm completely lost</span>
                </div>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h2 className="font-serif text-3xl font-semibold text-primary md:text-4xl">
                What interests you?
              </h2>
              <p className="mt-2 text-muted-foreground">Pick 1–5 areas that genuinely excite you.</p>
              <div className="mt-8 flex flex-wrap gap-2">
                {INTERESTS.map((i) => {
                  const active = profile.interests.includes(i);
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => toggleInterest(i)}
                      className={cn(
                        "rounded-full border-2 px-4 py-2 text-sm font-medium transition-all",
                        active
                          ? "border-accent bg-accent text-accent-foreground"
                          : "border-border bg-background text-foreground hover:border-primary/30"
                      )}
                    >
                      {i}
                    </button>
                  );
                })}
              </div>
              <div className="mt-4 text-xs text-muted-foreground">
                Selected: {profile.interests.length}/5
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <h2 className="font-serif text-3xl font-semibold text-primary md:text-4xl">
                Your strengths & dream career
              </h2>
              <p className="mt-2 text-muted-foreground">Pick skills you're naturally good at, and tell us your dream.</p>
              <div className="mt-8">
                <Label>Skills (pick 1–5)</Label>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SKILLS.map((s) => {
                    const active = profile.skills.includes(s);
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => toggleSkill(s)}
                        className={cn(
                          "rounded-full border-2 px-4 py-2 text-sm font-medium transition-all",
                          active
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-background text-foreground hover:border-primary/30"
                        )}
                      >
                        {SKILL_LABELS[s]}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-2 text-xs text-muted-foreground">Selected: {profile.skills.length}/5</div>
              </div>

              <div className="mt-8">
                <Label htmlFor="dream">Your dream career (optional)</Label>
                <Input
                  id="dream"
                  value={profile.dream}
                  onChange={(e) => setProfile((p) => ({ ...p, dream: e.target.value }))}
                  placeholder="e.g., Software Engineer, IAS, Doctor, Designer..."
                  maxLength={80}
                  className="mt-2 h-12 text-base"
                />
              </div>
            </>
          )}

          {/* Nav */}
          <div className="mt-10 flex items-center justify-between">
            <Button variant="ghost" onClick={prev} className="rounded-full">
              <ArrowLeft className="mr-1 h-4 w-4" />
              {step === 0 ? "Home" : "Back"}
            </Button>
            {step < TOTAL - 1 ? (
              <Button onClick={next} disabled={!canNext} className="rounded-full">
                Next <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            ) : (
              <Button onClick={submit} disabled={!canNext || submitting} className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90">
                {submitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</> : "Get my career path"}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
