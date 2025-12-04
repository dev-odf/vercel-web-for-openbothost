import React from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { MessageSquare, Users, Terminal, Code2, ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";


const SpotlightCard = ({
  children,
  className = "",
  spotlightColor = "rgba(59, 130, 246, 0.15)",
}) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      className={`group relative border border-border/60 bg-background/80 dark:bg-background/90 overflow-hidden rounded-3xl ${className}`}
      onMouseMove={handleMouseMove}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              500px circle at ${mouseX}px ${mouseY}px,
              ${spotlightColor},
              transparent 80%
            )
          `,
        }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
};


const About = () => {
  const { t } = useTranslation();

  const handleDiscordClick = () => {
    // window.open("https://discord.gg/your-server-link", "_blank");
    console.log("Discord clicked");
  };

  const values = [
    {
      title: t("about.values.creators.title", "Built for Creators"),
      icon: Code2,
      text: t(
        "about.values.creators.text",
        "No DevOps degree required. We handle the scaling, security, and uptime so you can focus entirely on building your community.",
      ),
    },
    {
      title: t("about.values.transparent.title", "Transparent by Default"),
      icon: Terminal,
      text: t(
        "about.values.transparent.text",
        "Clear limits, public status pages, and open logs. If something goes wrong, you see it in real time—and so do we.",
      ),
    },
    {
      title: t("about.values.community.title", "Community Driven"),
      icon: Users,
      text: t(
        "about.values.community.text",
        "Your feedback shapes the roadmap. From new regions to stack presets, we ship what active creators actually ask for.",
      ),
    }
  ];

  return (
    <section
      id="about"
      className="relative py-24 lg:py-32 overflow-hidden bg-muted/10 dark:bg-background"
    >
      

      <div className="container relative mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          

          <div className="text-center space-y-8 mb-20">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5"
            >
              <span className="text-[0.7rem] font-semibold tracking-[0.2em] uppercase text-primary">
                {t("about.badge", "Our Mission")}
              </span>
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
            >
              <span className="block text-foreground">
                {t("about.title.leading", "Everything Behind")}
              </span>
              <span className="block bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent pb-2">
                {t("about.title.brand", "OpenBotHost")}
              </span>
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              {t(
                "about.subtitle",
                "We're a small crew of infrastructure nerds building hosting that feels fast, predictable, and creator-friendly. Making deployment as simple as pressing play.",
              )}
            </motion.p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {values.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + 0.3 }}
              >
                <SpotlightCard className="h-full hover:shadow-lg hover:shadow-primary/10 transition-colors">
                  <div className="p-8 h-full flex flex-col relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 text-primary ring-1 ring-inset ring-primary/30">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-3 tracking-wide">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                      {item.text}
                    </p>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>

  
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="relative rounded-3xl overflow-hidden border border-primary/25 bg-background/80 dark:bg-background/95 p-8 md:p-12 text-center shadow-lg shadow-primary/10"
          >
          
            <div className="absolute inset-0 bg-gradient-to-r from-primary/15 via-primary-glow/10 to-accent/15 opacity-60" />
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/25 blur-[80px] rounded-full" />
            
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 max-w-4xl mx-auto">
              <div className="text-left space-y-2">
                <h3 className="text-2xl font-bold text-foreground flex items-center gap-3">
                  <MessageSquare className="w-6 h-6 text-primary" />
                  {t("about.community.title", "Join the Community")}
                </h3>
                <p className="text-muted-foreground max-w-md">
                  {t(
                    "about.community.text",
                    "Hang out with the team, get early access to features, and help us stress-test new infrastructure.",
                  )}
                </p>
              </div>

              <button
                onClick={handleDiscordClick}
                className="group relative flex items-center gap-3 px-8 py-4 rounded-xl font-bold transition-all duration-300 bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-1"
              >
                <span>{t("about.community.cta", "Join Discord Server")}</span>
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};


export default About;