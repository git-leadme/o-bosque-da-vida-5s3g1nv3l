import React, { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import useAppStore, { UserData, TreeData } from '@/stores/useAppStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Slider } from '@/components/ui/slider'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts'
import { toast } from 'sonner'
import { DIMENSIONS } from '@/lib/algorithms'

export default function Index() {
  const { onboarded, completeOnboarding } = useAppStore()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [data, setData] = useState<UserData>({} as UserData)
  const [trees, setTrees] = useState<TreeData>({
    purpose: 5,
    mental: 5,
    emotional: 5,
    physical: 5,
    relationships: 5,
    prosperity: 5,
  })

  if (onboarded) return <Navigate to="/dashboard" replace />

  const handleNext = () => setStep((s) => s + 1)

  const handleFinish = () => {
    const initialTrees = {
      purpose: trees.purpose * 100,
      mental: trees.mental * 100,
      emotional: trees.emotional * 100,
      physical: trees.physical * 100,
      relationships: trees.relationships * 100,
      prosperity: trees.prosperity * 100,
    }
    completeOnboarding(data, initialTrees)
    toast.success('🎊 Bem-vindo ao Bosque da Vida!', {
      description: 'Você desbloqueou: Bosque Completo + 750 Pontos',
    })
    navigate('/dashboard')
  }

  const chartData = DIMENSIONS.map((d) => ({
    subject: d.label,
    value: trees[d.key as keyof TreeData],
    fullMark: 10,
  }))

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background to-muted">
      <div className="w-full max-w-lg bg-card p-6 md:p-8 rounded-2xl shadow-lg border animate-fade-in-up">
        {step === 1 && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-bold text-primary tracking-tight">
                Bosque da Vida SEDEP
              </h1>
              <p className="text-muted-foreground">Sua jornada de transformação começa aqui.</p>
            </div>
            <div className="space-y-5">
              <div className="space-y-2">
                <Label>Nome Completo</Label>
                <Input
                  value={data.name || ''}
                  onChange={(e) => setData({ ...data, name: e.target.value })}
                  placeholder="Como você gosta de ser chamado"
                />
              </div>
              <div className="space-y-2">
                <Label>E-mail</Label>
                <Input
                  type="email"
                  value={data.email || ''}
                  onChange={(e) => setData({ ...data, email: e.target.value })}
                  placeholder="seu@email.com"
                />
              </div>
              <div className="space-y-3">
                <Label>Faixa Etária</Label>
                <RadioGroup
                  onValueChange={(v) => setData({ ...data, ageGroup: v })}
                  className="grid grid-cols-2 gap-2"
                >
                  <div className="flex items-center space-x-2 border rounded-md p-3">
                    <RadioGroupItem value="18-30" id="age1" />
                    <Label htmlFor="age1" className="cursor-pointer">
                      18-30 anos
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 border rounded-md p-3">
                    <RadioGroupItem value="31-45" id="age2" />
                    <Label htmlFor="age2" className="cursor-pointer">
                      31-45 anos
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 border rounded-md p-3">
                    <RadioGroupItem value="46-60" id="age3" />
                    <Label htmlFor="age3" className="cursor-pointer">
                      46-60 anos
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 border rounded-md p-3">
                    <RadioGroupItem value="60+" id="age4" />
                    <Label htmlFor="age4" className="cursor-pointer">
                      60+ anos
                    </Label>
                  </div>
                </RadioGroup>
              </div>
              <div className="flex items-center space-x-2 pt-2">
                <Checkbox id="lgpd" />
                <Label
                  htmlFor="lgpd"
                  className="text-sm font-normal text-muted-foreground cursor-pointer"
                >
                  Autorizo a coleta de dados e concordo com a Política de Privacidade.
                </Label>
              </div>
              <Button
                size="lg"
                className="w-full text-base"
                onClick={() => {
                  if (!data.name || !data.email || !data.ageGroup)
                    return toast.error('Preencha todos os campos!')
                  handleNext()
                  toast('🎉 Parabéns!', { description: 'Você desbloqueou 100 Pontos Iniciais' })
                }}
              >
                Começar Agora
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-primary">Sua Estrela SEDEP</h2>
              <p className="text-sm text-muted-foreground">
                Avalie seu nível atual em cada dimensão (0-10).
              </p>
            </div>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#6b7280' }} />
                  <PolarRadiusAxis angle={30} domain={[0, 10]} tick={false} axisLine={false} />
                  <Radar
                    name="Estrela"
                    dataKey="value"
                    stroke="#16A34A"
                    fill="#16A34A"
                    fillOpacity={0.6}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-5 max-h-56 overflow-y-auto px-2 pb-2">
              {DIMENSIONS.map((dim) => (
                <div key={dim.key} className="space-y-3">
                  <div className="flex justify-between text-sm items-center">
                    <Label className="font-semibold">{dim.label}</Label>
                    <span className="font-bold bg-muted px-2 py-1 rounded-md">
                      {trees[dim.key as keyof TreeData]}
                    </span>
                  </div>
                  <Slider
                    max={10}
                    step={1}
                    value={[trees[dim.key as keyof TreeData]]}
                    onValueChange={(v) => setTrees({ ...trees, [dim.key]: v[0] })}
                    className="cursor-grab"
                  />
                </div>
              ))}
            </div>
            <Button
              size="lg"
              className="w-full text-base"
              onClick={() => {
                handleNext()
                toast('🌟 Diagnóstico Completo!', {
                  description: 'Você desbloqueou: Bosque Personalizado + 150 Pontos',
                })
              }}
            >
              Próximo
            </Button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-primary">Perfil Profissional</h2>
              <p className="text-sm text-muted-foreground">
                Isso nos ajuda a personalizar seus desafios diários.
              </p>
            </div>
            <div className="space-y-5">
              <div className="space-y-2">
                <Label>Situação Profissional Atual</Label>
                <Select onValueChange={(v) => setData({ ...data, role: v })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="executivo">🏢 Executivo / Gestor</SelectItem>
                    <SelectItem value="rh" className="font-bold text-primary bg-primary/5">
                      👥 Profissional de RH
                    </SelectItem>
                    <SelectItem value="empreendedor">🚀 Empreendedor</SelectItem>
                    <SelectItem value="autonomo">🎯 Profissional Autônomo</SelectItem>
                    <SelectItem value="transicao">🔄 Transição de Carreira</SelectItem>
                  </SelectContent>
                </Select>
                {data.role === 'rh' && (
                  <p className="text-xs text-primary font-medium mt-1">
                    Você é um multiplicador de transformação!
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label>Setor/Indústria</Label>
                <Select onValueChange={(v) => setData({ ...data, industry: v })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tech">💻 Tecnologia</SelectItem>
                    <SelectItem value="finance">💰 Finanças & Seguros</SelectItem>
                    <SelectItem value="health">🏥 Saúde</SelectItem>
                    <SelectItem value="education">📚 Educação</SelectItem>
                    <SelectItem value="retail">🏪 Varejo & Comércio</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-3">
                <Label>Qual é seu maior desafio atual?</Label>
                <RadioGroup
                  onValueChange={(v) => setData({ ...data, primaryChallenge: v })}
                  className="space-y-2"
                >
                  <div className="flex items-center space-x-3 border rounded-md p-3">
                    <RadioGroupItem value="burnout" id="c1" />
                    <Label htmlFor="c1" className="cursor-pointer font-medium text-sm">
                      🔥 Burnout / Esgotamento
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 border rounded-md p-3">
                    <RadioGroupItem value="balance" id="c2" />
                    <Label htmlFor="c2" className="cursor-pointer font-medium text-sm">
                      ⚖️ Falta de Equilíbrio Vida-Trabalho
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 border rounded-md p-3">
                    <RadioGroupItem value="identity" id="c3" />
                    <Label htmlFor="c3" className="cursor-pointer font-medium text-sm">
                      🤔 Crise de Identidade
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 border rounded-md p-3">
                    <RadioGroupItem value="purpose" id="c4" />
                    <Label htmlFor="c4" className="cursor-pointer font-medium text-sm">
                      🎯 Busca de Propósito
                    </Label>
                  </div>
                </RadioGroup>
              </div>
              <Button
                size="lg"
                className="w-full text-base"
                onClick={() => {
                  if (!data.role || !data.industry || !data.primaryChallenge)
                    return toast.error('Preencha todos os campos!')
                  handleNext()
                  toast('✅ Perfil Completo!', { description: '+ 150 Pontos na sua conta' })
                }}
              >
                Próximo
              </Button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-primary">Objetivos Pessoais</h2>
              <p className="text-sm text-muted-foreground">
                Pense grande, mas seja realista em suas respostas.
              </p>
            </div>
            <div className="space-y-5">
              <div className="space-y-2">
                <Label>Qual é seu maior desafio AGORA?</Label>
                <Textarea
                  rows={3}
                  value={data.primaryChallenge || ''}
                  onChange={(e) => setData({ ...data, primaryChallenge: e.target.value })}
                  placeholder="Ex: Sinto que trabalho demais e não tenho tempo para mim..."
                  className="resize-none"
                />
              </div>
              <div className="space-y-2">
                <Label>O que você quer alcançar em 90 dias?</Label>
                <Textarea
                  rows={3}
                  value={data.vision90Days || ''}
                  onChange={(e) => setData({ ...data, vision90Days: e.target.value })}
                  placeholder="Ex: Quero organizar minha rotina e..."
                  className="resize-none"
                />
              </div>
              <div className="pt-2">
                <Button
                  size="lg"
                  className="w-full text-base bg-green-600 hover:bg-green-700 text-white"
                  onClick={handleFinish}
                >
                  Confirmar e Iniciar Jornada
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
