import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";

export const LanguageSwitcher = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={() => setLanguage(language === "pt" ? "en" : "pt")}
      className="h-8 gap-1.5 rounded-full px-2.5 font-mono text-xs text-muted-foreground hover:bg-secondary hover:text-foreground"
      aria-label={language === "pt" ? "Switch language to English" : "Mudar idioma para Português"}
    >
      <Globe size={14} />
      <span>{language === "pt" ? "EN" : "PT"}</span>
    </Button>
  );
};
