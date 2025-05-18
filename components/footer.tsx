import Link from "next/link"

export default function Footer() {
  return (
    <footer className="border-t py-6 md:py-8">
      <div className="container flex flex-col items-center justify-between gap-4 md:flex-row max-w-4xl mx-auto px-4 md:px-8">
        <p className="text-center text-sm text-muted-foreground md:text-left">
          &copy; {new Date().getFullYear()} HabitTrack. All rights reserved.
        </p>
        <nav className="flex gap-4 text-sm text-muted-foreground">
{/* add my social link */}
        </nav>
      </div>
    </footer>
  )
}
