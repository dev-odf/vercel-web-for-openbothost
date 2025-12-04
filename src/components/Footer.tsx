import React from "react";
import { motion } from "framer-motion";
import { Server, Github, Twitter, MessageCircle, Heart, CheckCircle2 } from "lucide-react";
import { useTranslation } from "react-i18next";


const Footer = () => {
  const { t } = useTranslation();

  const socialLinks = [
    { icon: MessageCircle, href: "#", label: "Discord" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Github, href: "#", label: "GitHub" },
  ];

  return (
    <motion.footer
      className="relative bg-muted/10 dark:bg-background border-t border-border/60 pt-20 pb-10 overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
    
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            
          
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-background/80 dark:bg-background/90 border border-border/60">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-[10px] font-bold tracking-widest uppercase text-muted-foreground">
                    Systems Normal
                  </span>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
                    <Server className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-xl font-bold bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent">
                    OpenBotHost
                  </span>
                </div>
                
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                  {t("footer.description")}
                </p>
              </div>

              
              <div className="flex gap-4">
                {socialLinks.map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    className="w-10 h-10 rounded-xl bg-background/80 dark:bg-background/90 border border-border/60 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 hover:bg-primary/10 transition-all duration-300"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* --- Links Columns --- */}
            <div>
              <h4 className="text-sm font-bold text-foreground uppercase tracking-wider mb-6">
                {t("footer.services")}
              </h4>
              <ul className="space-y-4">
                {[
                  { label: t("footer.discordBot"), href: "#services" },
                  { label: t("footer.gameServer"), href: "#services" },
                  { label: t("footer.websiteHosting"), href: "#services" },
                ].map((link, idx) => (
                  <li key={idx}>
                    <a href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group">
                      <span className="w-1 h-1 rounded-full bg-primary/0 group-hover:bg-primary transition-all" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-foreground uppercase tracking-wider mb-6">
                {t("footer.resources")}
              </h4>
              <ul className="space-y-4">
                {[
                  { label: t("footer.documentation"), href: "#" },
                  { label: t("footer.api"), href: "#" },
                  { label: t("footer.statusPage"), href: "#", highlight: true },
                ].map((link, idx) => (
                  <li key={idx}>
                    <a href={link.href} className={`text-sm transition-colors flex items-center gap-2 group ${link.highlight ? "text-primary hover:text-primary/80" : "text-muted-foreground hover:text-primary"}`}>
                      {link.highlight && <CheckCircle2 className="w-3 h-3" />}
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-foreground uppercase tracking-wider mb-6">
                {t("footer.community")}
              </h4>
              <ul className="space-y-4">
                {[
                  { label: t("footer.discord"), href: "#" },
                  { label: t("footer.support"), href: "#" },
                  { label: t("footer.contact"), href: "#" },
                ].map((link, idx) => (
                  <li key={idx}>
                    <a href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group">
                      <span className="w-1 h-1 rounded-full bg-primary/0 group-hover:bg-primary transition-all" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* bottom */}
          <div className="pt-8 border-t border-border/60 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              {t("footer.copyright")}
            </p>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-foreground transition-colors">Cookies</a>
            </div>
          </div>

        </div>
      </div>
    </motion.footer>
  );
};



export default Footer;