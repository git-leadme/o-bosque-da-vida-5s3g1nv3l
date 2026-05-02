import React, { createContext, useContext, useState, ReactNode } from 'react'

export type UserData = {
  name: string
  email: string
  ageGroup: string
  role: string
  industry: string
  primaryChallenge: string
  vision90Days: string
}

export type TreeData = {
  purpose: number
  mental: number
  emotional: number
  physical: number
  relationships: number
  prosperity: number
}

export type AppState = {
  onboarded: boolean
  userData: UserData
  trees: TreeData
  points: number
  streak: number
  completeOnboarding: (data: UserData, initialTrees: TreeData) => void
  addPoints: (amount: number) => void
  completeChallenge: (type: 'quero' | 'posso' | 'mereco') => void
}

const AppContext = createContext<AppState | null>(null)

export default function useAppStore() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useAppStore must be used within AppStoreProvider')
  return context
}

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [onboarded, setOnboarded] = useState(false)
  const [userData, setUserData] = useState<UserData>({} as UserData)
  const [trees, setTrees] = useState<TreeData>({
    purpose: 0,
    mental: 0,
    emotional: 0,
    physical: 0,
    relationships: 0,
    prosperity: 0,
  })
  const [points, setPoints] = useState(0)
  const [streak, setStreak] = useState(0)

  const completeOnboarding = (data: UserData, initialTrees: TreeData) => {
    setUserData(data)
    setTrees(initialTrees)
    setPoints(750)
    setStreak(1)
    setOnboarded(true)
  }

  const addPoints = (amount: number) => setPoints((p) => p + amount)

  const completeChallenge = (type: string) => {
    addPoints(15)
    setStreak((s) => s + 1)
    setTrees((t) => ({
      purpose: Math.min(1000, t.purpose + 10),
      mental: Math.min(1000, t.mental + 10),
      emotional: Math.min(1000, t.emotional + 10),
      physical: Math.min(1000, t.physical + 10),
      relationships: Math.min(1000, t.relationships + 10),
      prosperity: Math.min(1000, t.prosperity + 10),
    }))
  }

  return (
    <AppContext.Provider
      value={{
        onboarded,
        userData,
        trees,
        points,
        streak,
        completeOnboarding,
        addPoints,
        completeChallenge,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}
