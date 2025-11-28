"use client"

import Image from "next/image"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageSwitcher } from "@/components/language-switcher"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface HeaderProps {
  language: "en" | "si" | "ta"
  isDark: boolean
  onThemeToggle: () => void
  onLanguageChange: (lang: "en" | "si" | "ta") => void
}

export function Header({ language, isDark, onThemeToggle, onLanguageChange }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
        {/* Logo and Brand */}
        <Link href="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
          <div className="relative w-10 h-10">
            <Image src="/rescuelink-logo.png" alt="RescueLink" fill className="object-contain" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-xl font-bold text-primary">RescueLink</h1>
            <p className="text-xs text-muted-foreground">Disaster Management</p>
          </div>
        </Link>

        {/* Controls */}
        <div className="flex items-center gap-2 md:gap-3">
          <Link href="/verify-volunteers">
            <Button variant="outline" size="sm" className="gap-2 hidden sm:flex bg-transparent">
              {language === "en" && "Admin"}
              {language === "si" && "පරිපාලක"}
              {language === "ta" && "நிர்வாகி"}
            </Button>
          </Link>
          <Link href="/volunteer/login">
            <Button variant="outline" size="sm" className="gap-2 hidden sm:flex bg-transparent">
              {language === "en" && "Volunteer"}
              {language === "si" && "ස්වේච්ඡා සේවක"}
              {language === "ta" && "தன்னார்வலர்"}
            </Button>
          </Link>
          <ThemeToggle isDark={isDark} onToggle={onThemeToggle} />
          <LanguageSwitcher language={language} setLanguage={onLanguageChange} />
        </div>
      </div>
    </header>
  )
}
