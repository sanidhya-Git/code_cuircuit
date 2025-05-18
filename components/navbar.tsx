import Link from "next/link"
import { CheckSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ModeToggle } from "@/components/mode-toggle"

export default function Navbar() {
  return (
    <header className="border-b">
      <div className="flex h-16 items-center px-4 md:px-8 max-w-4xl mx-auto">
        <Link href="/" className="flex items-center gap-2">
          <CheckSquare className="h-6 w-6 text-primary" />
          <span className="font-bold text-xl">HabitTrack</span>
        </Link>
        <nav className="ml-auto flex items-center gap-4">
        
          <ModeToggle />
        </nav>
      </div>
    </header>
  )
}
