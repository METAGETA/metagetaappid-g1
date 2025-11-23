"use client"

import { useState } from "react"
import { LiquidButton } from "./components/liquid-button"
import { LiquidGlass } from "./components/liquid-glass"

export default function Page() {
  const [toggleStates, setToggleStates] = useState({
    beta: false,
    meta: false,
    geta: false,
  })

  const buttons = [
    {
      id: "beta",
      label: "BETA",
      activeBackground: "linear-gradient(135deg, rgba(94, 23, 235, 0.8) 0%, rgba(75, 18, 188, 0.8) 100%)",
      activeBorder: "rgba(94, 23, 235, 0.9)",
      active: toggleStates.beta,
    },
    {
      id: "meta",
      label: "META",
      activeBackground: "linear-gradient(135deg, rgba(94, 23, 235, 0.8) 0%, rgba(75, 18, 188, 0.8) 100%)",
      activeBorder: "rgba(94, 23, 235, 0.9)",
      active: toggleStates.meta,
    },
    {
      id: "geta",
      label: "GETA",
      activeBackground: "linear-gradient(135deg, rgba(94, 23, 235, 0.8) 0%, rgba(75, 18, 188, 0.8) 100%)",
      activeBorder: "rgba(94, 23, 235, 0.9)",
      active: toggleStates.geta,
    },
  ]

  const handleToggle = (buttonId: string) => {
    setToggleStates((prev) => ({
      ...prev,
      [buttonId as keyof typeof prev]: !prev[buttonId as keyof typeof prev],
    }))
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden">
      <div
        className="fixed inset-0 w-full h-full z-0"
        style={{
          backgroundImage: `url('/background.svg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      <div className="absolute inset-0 bg-black/20 z-10" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-blue-400/5 rounded-full blur-2xl animate-pulse"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative z-20 text-center mb-12">
        <h1 className="text-3xl font-bold mb-4 text-balance" style={{ color: "#5e17eb" }}>
          Velkomin inn í gæðakerfi skólans
        </h1>
        <p className="text-base text-balance" style={{ color: "#5e17eb" }}>
          Skólaumbætur með kröftugu innra mati
        </p>
      </div>

      <LiquidGlass
        variant="panel"
        intensity="medium"
        rippleEffect={false}
        flowOnHover={false}
        stretchOnDrag={false}
        className="relative z-20"
        style={{ padding: "24px", borderRadius: "64px" }}
      >
        <div className="flex gap-4 relative">
          {buttons.map((button) => {
            return (
              <LiquidButton
                key={button.id}
                variant="primary"
                size="xl"
                onClick={() => handleToggle(button.id)}
                rippleEffect={false}
                className="shadow-2xl w-24 h-24 !p-0 !rounded-full flex items-center justify-center transition-all duration-300"
                style={{
                  width: "96px",
                  height: "96px",
                  padding: "0",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: button.active ? button.activeBackground : undefined,
                  borderColor: button.active ? button.activeBorder : undefined,
                  boxShadow: button.active
                    ? "inset 0 4px 12px rgba(0, 0, 0, 0.4), inset 0 2px 4px rgba(0, 0, 0, 0.3)"
                    : undefined,
                  transform: button.active ? "scale(0.95)" : "scale(1)",
                }}
              >
                <span className="text-white font-bold text-sm pointer-events-none">{button.label}</span>
              </LiquidButton>
            )
          })}
        </div>
      </LiquidGlass>
    </div>
  )
}
