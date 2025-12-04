import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Session } from "@supabase/supabase-js";

const Panel = () => {
  const navigate = useNavigate();
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session once on mount
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
      if (!session) {
        // Replace the history entry so the user only needs one "back"
        navigate("/auth", { replace: true });
      }
    });

    // Listen for auth sign-out and redirect away from panel
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setSession(session);
      if (event === "SIGNED_OUT" || !session) {
        navigate("/auth", { replace: true });
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-6">Open Panel</h1>
          <p className="text-muted-foreground mb-8">
            Access your Pterodactyl panel below. Replace the URL with your actual panel address.
          </p>
          
          <div className="w-full h-[800px] border border-border rounded-lg overflow-hidden bg-background">
            <iframe
              src="https://your-pterodactyl-panel-url.com"
              className="w-full h-full"
              title="Pterodactyl Panel"
              allow="fullscreen"
            />
          </div>
          
          <div className="mt-4 p-4 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground">
              <strong>Note:</strong> Update the iframe src in src/pages/Panel.tsx with your actual Pterodactyl panel URL.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Panel;
