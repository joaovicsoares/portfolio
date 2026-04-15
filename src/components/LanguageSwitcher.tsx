import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";

export const LanguageSwitcher = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => setLanguage(language === "en" ? "pt" : "en")}
      className="gap-2 text-muted-foreground hover:text-primary"
    >
      <Globe size={16} />
      <span className="text-sm font-medium">{language === "en" ? "PT" : "EN"}</span>
    </Button>
  );
};
