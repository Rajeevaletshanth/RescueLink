"use client"

import { useState, useEffect } from "react"
import { LanguageSwitcher } from "@/components/language-switcher"
import { VolunteerDashboard } from "@/components/volunteer-dashboard"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function VolunteersPage() {
  const [language, setLanguage] = useState<"en" | "si" | "ta">("en")
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    setIsDark(prefersDark)
    if (prefersDark) {
      document.documentElement.classList.add("dark")
    }
  }, [])

  const toggleTheme = () => {
    const newIsDark = !isDark
    setIsDark(newIsDark)
    if (newIsDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                {language === "en" ? "Back" : language === "si" ? "ආපසු" : "திரும்பவும்"}
              </Button>
            </Link>
            <h1 className="text-2xl font-bold text-primary">
              {language === "en" && "Volunteer Network"}
              {language === "si" && "ස්වේච්ඡා ජාලය"}
              {language === "ta" && "தன்னார்வ நেட்வொர்க்"}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
            <LanguageSwitcher language={language} setLanguage={setLanguage} />
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <VolunteerDashboard language={language} />
      </main>

      <footer className="border-t border-border bg-muted py-8 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            {language === "en" && "© 2025 Disaster Relief Hub - Building trusted networks for emergency response"}
            {language === "si" && "© 2025 ආපදා සහාය මධ්‍යස්ථානය"}
            {language === "ta" && "© 2025 பேரிடர் நிவாரண மையம்"}
          </p>
        </div>
      </footer>
    </div>
  )
}
