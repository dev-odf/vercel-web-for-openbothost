import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Menu, Languages, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "next-themes";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import logo from "/assets/logo.png";

const languages = [
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "es", name: "Español", flag: "🇪🇸" },
  { code: "fr", name: "Français", flag: "🇫🇷" },
  { code: "de", name: "Deutsch", flag: "🇩🇪" },
];

const Navbar = () => {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const { i18n, t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [languageModalOpen, setLanguageModalOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const languageModalRef = useRef<HTMLDivElement>(null);

  const currentLanguage =
    languages.find((lang) => lang.code === i18n.language) || languages[0];

  // Close menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
      if (
        languageModalRef.current &&
        !languageModalRef.current.contains(event.target as Node)
      ) {
        setLanguageModalOpen(false);
      }
    };

    if (menuOpen || languageModalOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen, languageModalOpen]);

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 py-3 flex justify-center">
        <div ref={menuRef} className="relative flex w-full max-w-4xl items-center justify-between gap-4 rounded-full bg-transparent backdrop-blur-3xl px-3 sm:px-5 py-2 shadow-md shadow-primary/10 border border-border/70 transition-shadow duration-300 hover:shadow-primary/25">
  
          <button
            type="button"
            className="flex items-center gap-3 rounded-full px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
            onClick={() => navigate("/")}
          >
            <span className="inline-flex h-9 w-9 items-center justify-center">
              <img
                src={logo}
                alt="OpenBotHost logo"
                className="h-7 w-7 object-contain"
              />
            </span>
            <span className="hidden md:inline text-sm font-medium tracking-tight text-foreground/80">
              OpenBotHost
            </span>
          </button>

  

          <div className="hidden sm:flex items-center gap-2 sm:gap-3 relative">
          <button
              type="button"
              onClick={() => navigate("/auth")}
              className="relative hidden sm:inline-flex items-center rounded-full bg-primary px-4 py-1.5 text-xs sm:text-sm font-medium text-primary-foreground shadow-md shadow-primary/40 hover:bg-primary/90 transition-colors overflow-hidden"
            >
              <span className="absolute inset-x-3 -bottom-3 h-6 rounded-full bg-primary/40 blur-xl" />
              <span className="relative">{t("nav.getStarted")}</span>
            </button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMenuOpen((open) => !open)}
              className="text-foreground"
              aria-expanded={menuOpen}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="relative text-foreground"
              title="Toggle dark / light"
            >
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>

     
            {menuOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 rounded-2xl border border-border/70 bg-background/95 shadow-lg shadow-primary/10 p-3 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setLanguageModalOpen(true);
                    setMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-between rounded-xl border border-border/60 px-3 py-2 text-sm text-foreground hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Languages className="h-4 w-4" />
                    <span>Language</span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {currentLanguage.code.toUpperCase()}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigate("/panel");
                    setMenuOpen(false);
                  }}
                  className="w-full rounded-xl border border-border/60 px-3 py-2 text-sm text-foreground hover:bg-muted transition-colors text-left"
                >
                  {t("nav.panel")}
                </button>
              </div>
            )}
          </div>

  
          <div className="flex items-center gap-2 sm:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="relative text-foreground"
              title="Toggle dark / light"
            >
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMenuOpen((open) => !open)}
              className="text-foreground"
              aria-expanded={menuOpen}
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>

      
          {menuOpen && (
            <div className="absolute right-2 top-full mt-2 w-56 rounded-2xl border border-border/70 bg-background/95 shadow-lg shadow-primary/10 p-3 flex flex-col gap-2 sm:hidden">
              <button
                type="button"
                onClick={() => {
                  setLanguageModalOpen(true);
                  setMenuOpen(false);
                }}
                className="w-full flex items-center justify-between rounded-xl border border-border/60 px-3 py-2 text-sm text-foreground hover:bg-muted transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Languages className="h-4 w-4" />
                  <span>Language</span>
                </div>
                <span className="text-xs text-muted-foreground">
                  {currentLanguage.code.toUpperCase()}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  navigate("/panel");
                  setMenuOpen(false);
                }}
                className="w-full rounded-xl border border-border/60 px-3 py-2 text-sm text-foreground hover:bg-muted transition-colors text-left"
              >
                {t("nav.panel")}
              </button>
              <button
                type="button"
                onClick={() => {
                  navigate("www.dash.openbot.host");
                  setMenuOpen(false);
                }}
                className="w-full rounded-xl bg-primary px-3 py-2 text-sm font-medium text-primary-foreground shadow-md shadow-primary/40 hover:bg-primary/90 transition-colors text-left"
              >
                {t("nav.getStarted")}
              </button>
            </div>
          )}
        </div>
      </div>


      <AnimatePresence>
        {languageModalOpen && (
          <>
           
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-background/20 backdrop-blur-md"
              onClick={() => setLanguageModalOpen(false)}
            />
           
            <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none">
              <motion.div
                ref={languageModalRef}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="w-full max-w-md rounded-3xl border border-border/70 bg-background/80 backdrop-blur-2xl shadow-2xl shadow-primary/10 p-6 pointer-events-auto"
                onClick={(e) => e.stopPropagation()}
              >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Languages className="h-5 w-5 text-primary" />
                  Select Language
                </h3>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setLanguageModalOpen(false)}
                  className="h-8 w-8"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="space-y-2">
                {languages.map((language) => {
                  const active = i18n.language === language.code;
                  return (
                    <button
                      key={language.code}
                      type="button"
                      onClick={() => {
                        i18n.changeLanguage(language.code);
                        setLanguageModalOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 rounded-xl px-4 py-3 text-left transition-all ${
                        active
                          ? "bg-primary/20 border border-primary/50 text-primary"
                          : "border border-border/60 hover:bg-muted/50 text-foreground"
                      }`}
                    >
                      <span className="text-2xl">{language.flag}</span>
                      <div className="flex-1">
                        <p className="font-semibold">{language.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {language.code.toUpperCase()}
                        </p>
                      </div>
                      {active && (
                        <div className="h-2 w-2 rounded-full bg-primary" />
                      )}
                    </button>
                  );
                })}
              </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
