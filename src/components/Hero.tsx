import { ArrowRight, Compass, Sparkles, GraduationCap, Briefcase, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import heroImg from "@/assets/hero-career.jpg";

interface HeroProps {
  onStart: () => void;
}

export const Hero = ({ onStart }: HeroProps) => {
  const { user, signOut } = useAuth();
  return (
    <section className="relative overflow-hidden bg-gradient-soft">
      {/* Top nav */}
      <header className="container flex items-center justify-between py-6">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Compass className="h-5 w-5" />
          </div>
          <span className="font-serif text-xl font-semibold text-primary">PathFinder</span>
        </div>
        <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
          <a href="#how" className="hover:text-primary transition-colors">How it works</a>
          <a href="#careers" className="hover:text-primary transition-colors">Careers</a>
          {user && <Link to="/history" className="hover:text-primary transition-colors">My reports</Link>}
        </nav>
        <div className="flex items-center gap-2">
          {user ? (
            <Button onClick={() => signOut()} variant="ghost" className="rounded-full">Sign out</Button>
          ) : (
            <Link to="/auth"><Button variant="ghost" className="rounded-full">Sign in</Button></Link>
          )}
          <Button onClick={onStart} variant="default" className="rounded-full">
            {user ? "Start" : "Start free"}
          </Button>
        </div>
      </header>

      <div className="container grid items-center gap-12 pb-24 pt-12 md:grid-cols-2 md:pt-20">
        <div className="animate-fade-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent-soft px-4 py-1.5 text-sm font-medium text-accent-foreground">
            <Sparkles className="h-4 w-4" />
            For students after 12th — built for India
          </div>
          <h1 className="text-balance font-serif text-5xl font-semibold leading-[1.05] text-primary md:text-7xl">
            Confused about your <em className="italic text-accent">career</em>?
            <br />
            We've got you.
          </h1>
          <p className="mt-6 max-w-xl text-balance text-lg text-muted-foreground">
            Personalized career guidance that goes beyond marks. Tell us your stream, interests,
            and skills — we'll map clear, motivating paths forward, including govt jobs and dream
            career roadmaps.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button onClick={onStart} size="lg" className="rounded-full bg-primary text-primary-foreground hover:bg-primary-glow shadow-elegant group">
              Find my career path
              <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <div className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Free</span> · Takes 2 minutes · No signup
            </div>
          </div>

          <div className="mt-12 flex items-center gap-8 text-sm text-muted-foreground">
            <div>
              <div className="font-serif text-2xl font-semibold text-primary">12+</div>
              career paths
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <div className="font-serif text-2xl font-semibold text-primary">All</div>
              streams covered
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <div className="font-serif text-2xl font-semibold text-primary">100%</div>
              personalized
            </div>
          </div>
        </div>

        <div className="relative animate-scale-in">
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-warm opacity-30 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] shadow-elegant">
            <img
              src={heroImg}
              alt="Student at career crossroads with paths to technology, medicine, law, business and government"
              width={1536}
              height={1152}
              className="h-full w-full object-cover"
            />
          </div>
          {/* Floating badges */}
          <div className="absolute -left-6 top-12 hidden rounded-2xl bg-card p-4 shadow-elegant md:flex md:items-center md:gap-3 animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-success/10 text-success">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Top match</div>
              <div className="font-semibold text-foreground">Software Engineer · 92%</div>
            </div>
          </div>
          <div className="absolute -right-4 bottom-12 hidden rounded-2xl bg-card p-4 shadow-elegant md:flex md:items-center md:gap-3 animate-fade-up" style={{ animationDelay: "0.6s" }}>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent-foreground">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Govt jobs</div>
              <div className="font-semibold text-foreground">UPSC, SSC, Banking</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
