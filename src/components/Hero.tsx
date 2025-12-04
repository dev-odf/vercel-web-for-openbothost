import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

const Hero = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <motion.section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
    
      <div className="absolute inset-0 bg-gradient-hero opacity-70" />

      <div className="pointer-events-none absolute inset-0 mix-blend-soft-light">
      
        <motion.div
          className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-primary/20 blur-3xl"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: [0, 1, 1, 0], scale: [0.8, 1, 1, 0.9] }}
          transition={{
            duration: 1.8,
            times: [0, 0.3, 0.7, 1],
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-accent/20 blur-3xl"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: [0, 1, 1, 0], scale: [0.8, 1, 1, 0.9] }}
          transition={{
            duration: 1.8,
            times: [0, 0.3, 0.7, 1],
            ease: "easeInOut",
            delay: 0.1,
          }}
        />
      </div>

   
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-background/0 via-background/60 to-background" />

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid gap-12 lg:gap-16 lg:grid-cols-2 lg:items-center max-w-6xl mx-auto">
          {/* Left: Copy & CTA */}
          <motion.div
            className="space-y-8"
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            {/* Badge row */}
            <div className="flex items-center mt-5 text-xs font-semibold tracking-[0.22em] uppercase text-primary">
              <span className="h-px w-10 rounded-full bg-primary/70" />
              <span className="text-[0.7rem]">Infrastructure 2.0</span>
            </div>

            {/* Main heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[0.9] tracking-tight">
              <span className="block text-foreground">{t("hero.title")}</span>
              <span className="block text-primary">
                {t("hero.titleHighlight")}
              </span>
              <span className="block text-foreground">{t("hero.titleEnd")}</span>
            </h1>

            {/* Subheading */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
              {t("hero.subtitle")} Host Discord bots, game servers, and modern web apps
              on fast, reliable infrastructure built for real workloads.
            </p>

            {/* CTA + micro copy */}
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <Button
                  variant="hero"
                  size="lg"
                  className="relative text-base md:text-lg h-14 px-8 inline-flex items-center gap-3 shadow-lg shadow-primary/30 dark:bg-gradient-to-r dark:from-primary dark:to-accent dark:text-primary-foreground"
                  onClick={() => navigate("/auth")}
                >
                  {t("hero.ctaMain")}
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  className="h-12 px-6 text-sm font-medium border-border/60 bg-background/60 hover:bg-background/80 backdrop-blur-sm inline-flex items-center gap-2"
                >
                  <Play className="h-4 w-4" />
                  <span>{t("hero.ctaSecondary")}</span>
                </Button>
              </div>
              <p className="text-xs text-muted-foreground flex items-center gap-2">
                <span className="inline-flex h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                <span>{t("hero.noCard")}</span>
              </p>
            </div>

            {/* Stack support card */}
            <motion.div
              className="mt-6 inline-flex max-w-md items-center gap-4 rounded-2xl border border-border/60 bg-background/70 px-5 py-4 shadow-lg shadow-primary/10 backdrop-blur-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
            >
              <div className="flex -space-x-3">

                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-background/80 bg-background shadow-sm ring-1 ring-border/60 overflow-hidden">
                  <img
                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
                    alt="Node.js logo"
                    className="h-7 w-7"
                  />
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-background/80 bg-background shadow-sm ring-1 ring-border/60 overflow-hidden">
                  <img
                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
                    alt="JavaScript logo"
                    className="h-7 w-7"
                  />
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-background/80 bg-background shadow-sm ring-1 ring-border/60 overflow-hidden">
                  <img
                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"
                    alt="HTML5 logo"
                    className="h-7 w-7"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-foreground">
                  Multi‑language hosting for bots and web apps.
                </p>
                <p className="text-xs text-muted-foreground">
                  JavaScript · Node.js · Python · HTML/CSS out of the box.
                </p>
              </div>
            </motion.div>
          </motion.div>

     
          <motion.div
            className="space-y-4 lg:space-y-6"
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          >
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1.1fr)] items-stretch">
              <div className="space-y-4">
                {/* card */}
                <motion.div
                  className="group relative flex flex-col overflow-hidden rounded-3xl border border-primary/25 bg-background/70 shadow-2xl shadow-primary/20 backdrop-blur-3xl"
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background/40 to-accent/10" />
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560732488-6b0df240254a?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center opacity-90 dark:opacity-70" />
                    <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/0 to-background/40 dark:from-background/60 dark:via-background/20 dark:to-background/80" />
                  </div>
                  <div className="relative flex items-center justify-between px-6 py-4 text-xs text-muted-foreground border-t border-border/60 bg-background/60">
                    <span className="uppercase tracking-[0.25em] text-foreground/70">
                      Live control
                    </span>
                    <span>Deploy, scale and monitor in real time</span>
                  </div>
                </motion.div>

       
                <motion.div
                  className="relative overflow-hidden rounded-3xl border border-border/60 bg-background/70 shadow-xl backdrop-blur-2xl"
                  whileHover={{ y: -3 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1561233835-f937539b95b9?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center opacity-90 dark:opacity-60" />
                    <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/0 to-background/40 dark:from-background/60 dark:via-background/20 dark:to-background/80" />
                  </div>
                  <div className="flex items-center justify-between px-6 py-4 text-xs text-muted-foreground">
                    <span className="uppercase tracking-[0.25em] text-foreground/70">
                      Stack ready
                    </span>
                    <span>Optimized for bots, game servers and modern web apps.</span>
                  </div>
                </motion.div>
              </div>

              {/* Steps list */}
              <motion.div
                className="flex flex-col rounded-3xl border border-border/70 bg-background/80 px-5 py-3 shadow-lg backdrop-blur-2xl"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                  Hosting workflow
                </p>
                <ol className="flex flex-col gap-3 text-sm mt-2">
                  {[
                    {
                      title: "Launch servers",
                      description: "Spin up Discord bots, game servers and sites in a few clicks.",
                    },
                    {
                      title: "Auto scale",
                      description: "Traffic-aware scaling so raids and premieres stay smooth under load.",
                    },
                    {
                      title: "Global deploy",
                      description: "Instant edges in key regions so your community feels close to the action.",
                    },
                  ].map((step, index) => (
                    <li
                      key={step.title}
                      className={`flex items-start gap-3 rounded-2xl px-3 py-2.5 transition-colors ${
                        index === 2
                          ? "border border-primary/60 bg-primary/10 shadow-[0_0_25px_rgba(59,130,246,0.35)]"
                          : "bg-muted/40 hover:bg-muted/60"
                      }`}
                    >
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-[0.7rem] font-semibold text-primary">
                        {`0${index + 1}`}
                      </div>
                      <div>
                        <p className="text-[0.9rem] font-semibold text-foreground">
                          {step.title}
                        </p>
                        <p className="text-[0.8rem] text-muted-foreground">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </motion.div>
            </div>

          
            <motion.div
              className="grid grid-cols-3 gap-3 rounded-3xl border border-border/60 bg-background/70 px-5 py-4 shadow-lg backdrop-blur-2xl text-xs"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
            >
              <div>
                <p className="text-muted-foreground uppercase tracking-[0.18em]">
                  Uptime
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground">99.9%</p>
              </div>
              <div>
                <p className="text-muted-foreground uppercase tracking-[0.18em]">
                  Regions
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground">10+</p>
              </div>
              <div>
                <p className="text-muted-foreground uppercase tracking-[0.18em]">
                  Deploy time
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground">&lt; 60s</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Hero;
