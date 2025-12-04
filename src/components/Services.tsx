import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

const Services = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const services = [
    {
      name: t("services.discordBot.name"),
      description: t("services.discordBot.description"),
      features: t("services.discordBot.features", { returnObjects: true }) as string[],
    },
    {
      name: t("services.gameServer.name"),
      description: t("services.gameServer.description"),
      features: t("services.gameServer.features", { returnObjects: true }) as string[],
    },
    {
      name: t("services.website.name"),
      description: t("services.website.description"),
      features: t("services.website.features", { returnObjects: true }) as string[],
    },
  ];

  return (
    <motion.section
      id="services"
      className="py-24 bg-muted/20 dark:bg-background"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1">
            <span className="text-[0.7rem] font-semibold tracking-[0.18em] uppercase text-primary">
              {t("services.badge")}
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">
            {t("services.title")}{" "}
            <span className="bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent">
              {t("services.titleHighlight")}
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            {t("services.subtitle")}
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <Card
                className={`relative flex h-full flex-col justify-between rounded-3xl border bg-background/90 dark:bg-background/95 px-7 py-7 shadow-md shadow-primary/5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-primary/25 ${
                  index === 1
                    ? "border-primary/70 ring-1 ring-primary/40"
                    : "border-border/60"
                }`}
              >
                <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-b from-primary/5 via-background/0 to-background/90 opacity-70 dark:opacity-90" />
                <div className="relative space-y-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-bold mb-1">{service.name}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                    {index === 1 && (
                      <span className="rounded-full bg-primary/20 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-primary">
                        {t("services.mostPopular")}
                      </span>
                    )}
                  </div>

                  <div className="text-4xl font-bold">
                    <span className="bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent">
                      {t("services.free")}
                    </span>
                    <span className="ml-1 text-sm font-medium text-muted-foreground">
                      {t("services.perTier")}
                    </span>
                  </div>

                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-foreground/90">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={index === 1 ? "glow" : "outline"}
                    className={`w-full ${
                      index !== 1
                        ? "border-primary/40 text-primary hover:bg-primary/10"
                        : ""
                    }`}
                    size="lg"
                    onClick={() => navigate("/auth")}
                  >
                    {t("services.getStarted")}
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Services;
