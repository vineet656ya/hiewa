"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Play, Pause, RotateCcw } from "lucide-react"

export function BreathingExercise() {
  const [isActive, setIsActive] = useState(false)
  const [phase, setPhase] = useState<"inhale" | "hold" | "exhale">("inhale")
  const [seconds, setSeconds] = useState(4)
  const [cycle, setCycle] = useState(0)

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null

    if (isActive) {
      interval = setInterval(() => {
        setSeconds((seconds) => {
          if (seconds === 1) {
            if (phase === "inhale") {
              setPhase("hold")
              return 4
            } else if (phase === "hold") {
              setPhase("exhale")
              return 4
            } else {
              setPhase("inhale")
              setCycle((c) => c + 1)
              return 4
            }
          }
          return seconds - 1
        })
      }, 1000)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isActive, phase])

  const reset = () => {
    setIsActive(false)
    setPhase("inhale")
    setSeconds(4)
    setCycle(0)
  }

  const getInstruction = () => {
    switch (phase) {
      case "inhale":
        return "Breathe In"
      case "hold":
        return "Hold"
      case "exhale":
        return "Breathe Out"
    }
  }

  const getCircleSize = () => {
    switch (phase) {
      case "inhale":
        return "scale-150"
      case "hold":
        return "scale-150"
      case "exhale":
        return "scale-100"
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardContent className="p-8 text-center">
        <div className="mb-8">
          <div
            className={`w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-blue-400 to-blue-600 transition-transform duration-[4000ms] ease-in-out ${getCircleSize()}`}
          />
        </div>

        <div className="mb-6">
          <h3 className="text-2xl font-semibold mb-2">{getInstruction()}</h3>
          <p className="text-4xl font-bold text-blue-600">{seconds}</p>
        </div>

        <div className="mb-6">
          <p className="text-sm text-muted-foreground">Cycle: {cycle}/5</p>
        </div>

        <div className="flex gap-2 justify-center">
          <Button onClick={() => setIsActive(!isActive)} className="bg-blue-500 hover:bg-blue-600">
            {isActive ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
            {isActive ? "Pause" : "Start"}
          </Button>
          <Button onClick={reset} variant="outline">
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
