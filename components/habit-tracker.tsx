"use client"

import { useState, useEffect } from "react"
import { Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { format } from "date-fns"

interface Habit {
  id: string
  name: string
  completed: boolean
  createdAt: string
}

export default function HabitTracker() {
  const [habits, setHabits] = useState<Habit[]>([])
  const [newHabitName, setNewHabitName] = useState("")
  const [progress, setProgress] = useState(0)
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const dateKey = format(selectedDate, "yyyy-MM-dd")

  // Load habits from localStorage on component mount
  useEffect(() => {
    const storedHabits = localStorage.getItem(`habits-${dateKey}`)
    if (storedHabits) {
      setHabits(JSON.parse(storedHabits))
    } else {
      // If no habits for this date, check if we have habits from previous days to copy
      const previousDayHabits = localStorage.getItem("habits-template")
      if (previousDayHabits) {
        const parsedHabits = JSON.parse(previousDayHabits).map((habit: Habit) => ({
          ...habit,
          completed: false,
        }))
        setHabits(parsedHabits)
        localStorage.setItem(`habits-${dateKey}`, JSON.stringify(parsedHabits))
      } else {
        setHabits([])
      }
    }
  }, [dateKey])

  // Update progress whenever habits change
  useEffect(() => {
    if (habits.length === 0) {
      setProgress(0)
      return
    }

    const completedCount = habits.filter((habit) => habit.completed).length
    const newProgress = Math.round((completedCount / habits.length) * 100)
    setProgress(newProgress)

    // Save to localStorage whenever habits change
    localStorage.setItem(`habits-${dateKey}`, JSON.stringify(habits))

    // Also save a template of current habits (without completion status)
    const habitsTemplate = habits.map((habit) => ({
      id: habit.id,
      name: habit.name,
      completed: false,
      createdAt: habit.createdAt,
    }))
    localStorage.setItem("habits-template", JSON.stringify(habitsTemplate))
  }, [habits, dateKey])

  const addHabit = () => {
    if (newHabitName.trim() === "") return

    const newHabit: Habit = {
      id: Date.now().toString(),
      name: newHabitName,
      completed: false,
      createdAt: new Date().toISOString(),
    }

    setHabits([...habits, newHabit])
    setNewHabitName("")
  }

  const toggleHabit = (id: string) => {
    setHabits(habits.map((habit) => (habit.id === id ? { ...habit, completed: !habit.completed } : habit)))
  }

  const deleteHabit = (id: string) => {
    setHabits(habits.filter((habit) => habit.id !== id))
  }

  const handleDateChange = (date: string) => {
    setSelectedDate(new Date(date))
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <CardTitle className="text-2xl font-bold">Daily Habit Tracker</CardTitle>
            <div className="flex items-center gap-2">
              <Label htmlFor="date-select" className="sr-only">
                Select Date
              </Label>
              <Input
                id="date-select"
                type="date"
                value={format(selectedDate, "yyyy-MM-dd")}
                onChange={(e) => handleDateChange(e.target.value)}
                className="w-full md:w-auto"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium">Daily Progress: {progress}%</h3>
                <span className="text-sm text-muted-foreground">
                  {habits.filter((h) => h.completed).length}/{habits.length} completed
                </span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Your Habits</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex gap-2">
              <Input
                placeholder="Add a new habit..."
                value={newHabitName}
                onChange={(e) => setNewHabitName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    addHabit()
                  }
                }}
              />
              <Button onClick={addHabit}>
                <Plus className="h-4 w-4 mr-2" />
                Add
              </Button>
            </div>

            {habits.length === 0 ? (
              <div className="text-center py-6 text-muted-foreground">
                No habits added yet. Add your first habit above!
              </div>
            ) : (
              <div className="space-y-2">
                {habits.map((habit) => (
                  <div
                    key={habit.id}
                    className={`flex items-center justify-between p-3 rounded-lg border ${
                      habit.completed ? "bg-muted/50" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Checkbox
                        id={`habit-${habit.id}`}
                        checked={habit.completed}
                        onCheckedChange={() => toggleHabit(habit.id)}
                      />
                      <Label
                        htmlFor={`habit-${habit.id}`}
                        className={`font-medium ${habit.completed ? "line-through text-muted-foreground" : ""}`}
                      >
                        {habit.name}
                      </Label>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => deleteHabit(habit.id)}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
