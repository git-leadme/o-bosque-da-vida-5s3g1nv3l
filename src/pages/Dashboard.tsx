import React from 'react'
import useAppStore from '@/stores/useAppStore'
import { getTreeState, getCentralTreeHealth, DIMENSIONS } from '@/lib/algorithms'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'

export default function Dashboard() {
  const { userData, trees, completeChallenge } = useAppStore()
  const health = getCentralTreeHealth(trees)

  const handleChallenge = () => {
    completeChallenge('posso')
    toast.success('Desafio completado com sucesso!', {
      description: '+15 Pontos SEDEP',
      icon: '🎉',
    })
  }

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-8 animate-fade-in-up">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            Olá, {userData.name}! 👋
          </h1>
          <p className="text-muted-foreground text-lg mt-1">
            Seu desafio de hoje está te esperando.
          </p>
        </div>
      </div>

      <Card className="bg-gradient-to-br from-card to-card/40 border-2 overflow-hidden shadow-sm">
        <CardContent className="p-6 md:p-10 flex flex-col items-center">
          <div className="relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center mb-8">
            <div className={`absolute flex flex-col items-center z-10 ${health.animation}`}>
              <span className="text-7xl md:text-[7rem] filter drop-shadow-2xl">⭐</span>
              <span className="mt-4 font-black bg-background/90 backdrop-blur px-3 py-1 rounded-full shadow-sm text-sm border border-border/50">
                VOCÊ ({health.health})
              </span>
              <span className={`text-xs font-black mt-2 tracking-widest ${health.color}`}>
                {health.status}
              </span>
            </div>
            {DIMENSIONS.map((dim, i) => {
              const angle = ((i * 60 - 90) * Math.PI) / 180
              const radius = window.innerWidth < 768 ? 130 : 160
              const x = Math.cos(angle) * radius
              const y = Math.sin(angle) * radius
              const treeVal = trees[dim.key as keyof typeof trees]
              const tState = getTreeState(treeVal)
              return (
                <div
                  key={dim.key}
                  style={{ transform: `translate(${x}px, ${y}px)` }}
                  className="absolute flex flex-col items-center group transition-transform hover:scale-110 cursor-pointer"
                >
                  <span className="text-4xl md:text-5xl filter drop-shadow-md transition-all">
                    {tState.icon}
                  </span>
                  <span className="text-[10px] md:text-xs font-semibold bg-background/90 backdrop-blur px-2 py-0.5 rounded shadow-sm truncate max-w-[80px] mt-1 border border-border/50 text-center">
                    {dim.label}
                  </span>
                </div>
              )
            })}
          </div>

          <div className="w-full grid grid-cols-2 md:grid-cols-6 gap-3 mt-4">
            {DIMENSIONS.map((dim) => {
              const val = trees[dim.key as keyof typeof trees]
              return (
                <div key={dim.key} className="p-3 rounded-xl bg-muted/40 border border-border/50">
                  <div className="text-xs font-semibold text-muted-foreground truncate">
                    {dim.label}
                  </div>
                  <div className="font-bold text-lg mt-0.5">{(val / 100).toFixed(1)}/10</div>
                  <div className="w-full bg-secondary h-2 mt-2 rounded-full overflow-hidden">
                    <div
                      className="h-full transition-all duration-1000 ease-out"
                      style={{ width: `${(val / 1000) * 100}%`, backgroundColor: dim.color }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="border-l-4 border-l-[#1E3A8A] shadow-sm flex flex-col">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#1E3A8A]/10 text-[#1E3A8A] dark:bg-[#1E3A8A]/20 dark:text-blue-400">
                🎯
              </div>
              Desafio Vespertino: Eu Posso
            </CardTitle>
            <CardDescription className="text-base font-medium text-foreground mt-2">
              Tome uma ação pequena apesar do medo que possa sentir agora.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 flex-1 flex flex-col justify-end">
            <div className="flex flex-wrap items-center text-sm font-medium text-muted-foreground gap-x-6 gap-y-3">
              <span className="flex items-center gap-1.5">
                <span className="text-lg">⏱️</span> 10 min
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-lg">📊</span> +15 pontos
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-lg">📖</span> Cap 6
              </span>
            </div>
            <Button size="lg" onClick={handleChallenge} className="w-full text-base font-bold">
              Começar Desafio
            </Button>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl">Seus 3 Poderes (Estrela SEDEP)</CardTitle>
            <CardDescription>O equilíbrio gera resultados brilhantes.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-[#F97316] font-bold">Eu Quero (Motivação)</span>
                <span className="font-bold">8/10</span>
              </div>
              <div className="h-3 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-[#F97316] w-[80%] rounded-full" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-[#1E3A8A] font-bold">Eu Posso (Preparação)</span>
                <span className="font-bold">6/10</span>
              </div>
              <div className="h-3 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-[#1E3A8A] w-[60%] rounded-full" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-[#16A34A] font-bold">Eu Mereço (Fidelização)</span>
                <span className="font-bold">7/10</span>
              </div>
              <div className="h-3 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-[#16A34A] w-[70%] rounded-full" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
