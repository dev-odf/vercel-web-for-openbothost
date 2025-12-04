import { Card } from "@/components/ui/card";
import { Bot, Server, Globe, Zap, Shield, Headphones, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";


const SpotlightCard = ({ children, className = "", spotlightColor = "rgba(59, 130, 246, 0.15)" }) => {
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
              650px circle at ${mouseX}px ${mouseY}px,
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

const Features = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: Bot,
      title: t("features.discordBot.title"),
      description: t("features.discordBot.description"),
    },
    {
      icon: Server,
      title: t("features.gameServer.title"),
      description: t("features.gameServer.description"),
      highlight: true,
    },
    {
      icon: Globe,
      title: t("features.website.title"),
      description: t("features.website.description"),
    },
    {
      icon: Zap,
      title: t("features.fast.title"),
      description: t("features.fast.description"),
    },
    {
      icon: Shield,
      title: t("features.secure.title"),
      description: t("features.secure.description"),
    },
    {
      icon: Headphones,
      title: t("features.support.title"),
      description: t("features.support.description"),
    },
  ];

  return (
    <motion.section
      id="features"
      className="py-32 bg-muted/10 dark:bg-background"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className="container mx-auto px-6">
      
        <div className="text-center max-w-4xl mx-auto mb-20 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5"
          >
            <span className="text-xs font-semibold tracking-[0.18em] uppercase text-primary">
              {t("features.badge")}
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
          >
            {t("features.title")}{" "}
            <span className="block bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent">
              {t("features.titleHighlight")}
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            {t("features.subtitle")}
          </motion.p>
        </div>

    
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
            >
              <SpotlightCard
                className={`h-full ${
                  feature.highlight
                    ? "border-primary/70 ring-2 ring-primary/30 bg-primary/5 dark:bg-primary/10 shadow-lg shadow-primary/10"
                    : "hover:shadow-lg hover:shadow-primary/5"
                }`}
                spotlightColor={feature.highlight ? "rgba(59, 130, 246, 0.25)" : "rgba(59, 130, 246, 0.1)"}
              >
                <div className="p-8 flex flex-col h-full relative z-10">
                  <div className="flex items-start justify-between mb-6">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-colors duration-300 ${
                        feature.highlight
                          ? "bg-primary/20 text-primary"
                          : "bg-primary/10 text-primary group-hover:bg-primary/20"
                      }`}
                    >
                      <feature.icon className="h-6 w-6" />
                    </div>
                    {feature.highlight && (
                      <span className="rounded-full bg-primary/20 border border-primary/30 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-primary">
                        {t("features.featured")}
                      </span>
                    )}
                  </div>

                  <div className="flex-1 space-y-3">
                    <h3 className="text-2xl font-bold leading-tight">{feature.title}</h3>
                    <p className="text-muted-foreground text-base leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

             
                  <div className="mt-8 pt-6 border-t border-border/60">
                    <div className="flex items-center text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors cursor-pointer">
                      <span>Learn more</span>
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Features;