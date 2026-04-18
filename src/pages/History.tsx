import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, FileText, Trash2, Loader2, Compass } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface AssessmentRow {
  id: string;
  name: string;
  stream: string;
  marks: number;
  confusion: number;
  matches: any[];
  created_at: string;
}

const History = () => {
  const { user, loading: authLoading, signOut } = useAuth();
  const navigate = useNavigate();
  const [items, setItems] = useState<AssessmentRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = "My Career Reports · PathFinder";
  }, []);

  useEffect(() => {
    if (!authLoading && !user) navigate("/auth");
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      const { data, error } = await supabase
        .from("assessments")
        .select("id, name, stream, marks, confusion, matches, created_at")
        .order("created_at", { ascending: false });
      if (error) toast.error("Failed to load reports");
      else setItems((data || []) as any);
      setLoading(false);
    };
    load();
  }, [user]);

  const remove = async (id: string) => {
    const { error } = await supabase.from("assessments").delete().eq("id", id);
    if (error) return toast.error("Delete failed");
    setItems((prev) => prev.filter((i) => i.id !== id));
    toast.success("Report deleted");
  };

  if (authLoading || loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gradient-soft">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-soft py-12">
      <div className="container max-w-4xl">
        <div className="mb-10 flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="h-4 w-4" /> Home
          </Link>
          <Button variant="ghost" onClick={() => signOut()} className="rounded-full">Sign out</Button>
        </div>

        <div className="mb-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-serif text-3xl font-semibold text-primary md:text-4xl">My Career Reports</h1>
            <p className="text-sm text-muted-foreground">All your saved assessments in one place.</p>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="rounded-3xl bg-card p-12 text-center shadow-soft">
            <FileText className="mx-auto h-12 w-12 text-muted-foreground" />
            <h2 className="mt-4 font-serif text-xl font-semibold text-primary">No reports yet</h2>
            <p className="mt-2 text-sm text-muted-foreground">Take your first career assessment to get started.</p>
            <Button onClick={() => navigate("/")} className="mt-6 rounded-full">Start assessment</Button>
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((it) => (
              <div key={it.id} className="rounded-2xl bg-card p-6 shadow-soft transition-all hover:shadow-elegant">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="text-xs text-muted-foreground">
                      {new Date(it.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                    </div>
                    <div className="mt-1 font-serif text-xl font-semibold text-primary">
                      {it.name}'s report
                    </div>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                      <span>{it.stream}</span>
                      <span>·</span>
                      <span>{it.marks}% marks</span>
                      <span>·</span>
                      <span>Confusion {it.confusion}/10</span>
                    </div>
                    {it.matches?.[0] && (
                      <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent-foreground">
                        Top match: {(it.matches[0] as any).title} · {(it.matches[0] as any).match}%
                      </div>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => remove(it.id)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default History;
