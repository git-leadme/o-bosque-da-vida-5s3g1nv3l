import React from 'react'
import useAppStore from '@/stores/useAppStore'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts'
import { DIMENSIONS } from '@/lib/algorithms'

export default function Progresso() {
  const { trees, points, streak } = useAppStore()
  const chartData = DIMENSIONS.map((d) => ({
    subject: d.label,
    value: trees[d.key as keyof typeof trees] / 100,
    fullMark: 10,
  }))
  const historyData = [
    { day: 'Seg', pts: 35 },
    { day: 'Ter', pts: 40 },
    { day: 'Qua', pts: 20 },
    { day: 'Qui', pts: 50 },
    { day: 'Sex', pts: 35 },
    { day: 'Sáb', pts: 60 },
    { day: 'Dom', pts: points % 100 },
  ]

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Seu Progresso</h1>
        <p className="text-muted-foreground text-lg mt-1">
          Acompanhe sua evolução através das 6 dimensões.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        <Card className="bg-[#1E3A8A] text-white border-0 shadow-md">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium opacity-90">Pontos SEDEP</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-5xl font-black">{points}</p>
          </CardContent>
        </Card>
        <Card className="bg-[#F97316] text-white border-0 shadow-md">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium opacity-90">Sequência Atual</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-5xl font-black">{streak} Dias</p>
          </CardContent>
        </Card>
        <Card className="bg-[#16A34A] text-white border-0 shadow-md">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium opacity-90">Nível do Bosque</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-5xl font-black">Broto</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mt-8">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl">Sua Estrela SEDEP</CardTitle>
            <CardDescription>O balanço entre suas 6 áreas de desenvolvimento.</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={chartData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fill: 'currentColor' }} />
                <PolarRadiusAxis angle={30} domain={[0, 10]} tick={false} axisLine={false} />
                <Radar
                  name="Nível"
                  dataKey="value"
                  stroke="#1E3A8A"
                  strokeWidth={2}
                  fill="#1E3A8A"
                  fillOpacity={0.4}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl">Histórico Semanal (Pontos)</CardTitle>
            <CardDescription>Sua consistência nos desafios diários.</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px] w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={historyData}>
                <XAxis
                  dataKey="day"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: 'currentColor' }}
                />
                <YAxis
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: 'currentColor' }}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(0,0,0,0.05)' }}
                  contentStyle={{
                    borderRadius: '12px',
                    border: 'none',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                  }}
                />
                <Bar dataKey="pts" fill="#16A34A" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
