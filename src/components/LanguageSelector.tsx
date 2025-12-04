import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Languages, ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";

const languages = [
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "es", name: "Español", flag: "🇪🇸" },
  { code: "fr", name: "Français", flag: "🇫🇷" },
  { code: "de", name: "Deutsch", flag: "🇩🇪" },
];

const LanguageSelector = () => {
  const { i18n } = useTranslation();

  const currentLanguage =
    languages.find((lang) => lang.code === i18n.language) || languages[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="gap-1 sm:gap-2 text-foreground hover:text-primary"
        >
          <Languages className="h-4 w-4" />
          <span className="font-medium">{currentLanguage.code.toUpperCase()}</span>
          <ChevronDown className="h-3 w-3" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-52 bg-background/95 border border-border/70 shadow-xl rounded-xl p-1 max-h-60 overflow-y-auto"
      >
        {languages.map((language) => {
          const active = i18n.language === language.code;
          return (
            <DropdownMenuItem
              key={language.code}
              onClick={() => i18n.changeLanguage(language.code)}
              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm cursor-pointer focus:bg-accent/80 focus:text-accent-foreground ${
                active ? "bg-accent text-accent-foreground" : ""
              }`}
            >
              <span className="w-8 text-xs font-semibold text-muted-foreground">
                {language.flag}
              </span>
              <span className="flex-1">{language.name}</span>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default LanguageSelector;
