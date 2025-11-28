"use client"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Globe } from "lucide-react"

interface LanguageSwitcherProps {
  language: "en" | "si" | "ta"
  setLanguage: (lang: "en" | "si" | "ta") => void
}

export function LanguageSwitcher({ language, setLanguage }: LanguageSwitcherProps) {
  const languageNames = {
    en: "English",
    si: "සිංහල",
    ta: "தமிழ்",
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
          <Globe className="h-4 w-4" />
          <span>{languageNames[language]}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup value={language} onValueChange={(val) => setLanguage(val as "en" | "si" | "ta")}>
          <DropdownMenuRadioItem value="en">English</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="si">සිංහල</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="ta">தமிழ்</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
