import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { BookOpen, PlayCircle, Headphones, Lock } from 'lucide-react'

export default function Aprender() {
  const modules = [
    {
      title: 'O Chamado',
      type: 'book',
      icon: BookOpen,
      desc: 'Capítulo 1: Origem pessoal e motivação inicial.',
      unlocked: true,
    },
    {
      title: 'As Raízes',
      type: 'audio',
      icon: Headphones,
      desc: 'Capítulo 2: Compreendendo seus influenciadores.',
      unlocked: true,
    },
    {
      title: 'Ativar o Eu Quero',
      type: 'video',
      icon: PlayCircle,
      desc: 'Módulo em vídeo focado no Propósito.',
      unlocked: true,
    },
    {
      title: 'Ativar o Eu Posso',
      type: 'video',
      icon: PlayCircle,
      desc: 'Módulo prático de Preparação e Ação.',
      unlocked: false,
    },
    {
      title: 'Ativar o Eu Mereço',
      type: 'video',
      icon: PlayCircle,
      desc: 'Módulo focado em Fidelização Pessoal.',
      unlocked: false,
    },
  ]

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Aprender</h1>
        <p className="text-muted-foreground text-lg mt-1">
          Explore o Método SEDEP através do Livro e Módulos Visuais.
        </p>
      </div>

      <Tabs defaultValue="modules" className="w-full mt-8">
        <TabsList className="grid w-full grid-cols-2 max-w-[400px] h-12 bg-muted/50 p-1">
          <TabsTrigger value="modules" className="rounded-md font-semibold">
            Módulos
          </TabsTrigger>
          <TabsTrigger value="book" className="rounded-md font-semibold">
            Livro Interativo
          </TabsTrigger>
        </TabsList>
        <TabsContent value="modules" className="mt-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {modules.map((mod, i) => (
              <Card
                key={i}
                className={`hover:shadow-md transition-shadow group relative overflow-hidden ${!mod.unlocked && 'opacity-70'}`}
              >
                {!mod.unlocked && (
                  <div className="absolute inset-0 bg-background/50 z-10 flex items-center justify-center">
                    <Lock className="w-8 h-8 text-muted-foreground" />
                  </div>
                )}
                <CardHeader className="pb-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <mod.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg leading-tight">{mod.title}</CardTitle>
                  <CardDescription className="line-clamp-2">{mod.desc}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    variant={mod.unlocked ? 'outline' : 'secondary'}
                    className="w-full font-semibold"
                  >
                    {mod.unlocked ? 'Acessar Módulo' : 'Bloqueado'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="book" className="mt-6">
          <Card className="shadow-sm border-2">
            <CardHeader className="border-b bg-muted/20 pb-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary text-primary-foreground rounded-lg">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <CardTitle className="text-2xl">O Bosque da Vida (E-book)</CardTitle>
                  <CardDescription className="text-base mt-1 text-foreground">
                    Continue de onde parou: <strong>Capítulo 3 - Interdependência</strong>
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-8">
              <div className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground">
                <h3 className="text-foreground">Capítulo 3: A Força dos Relacionamentos</h3>
                <p>
                  A interdependência é o princípio inegável de que o crescimento de uma área da
                  nossa vida afeta diretamente as demais. Quando o Menino Silva entendeu que suas
                  raízes influenciavam não apenas seu passado, mas definiam os limites dos seus
                  galhos no futuro, tudo mudou.
                </p>
                <p>
                  O poder dos influenciadores está muitas vezes invisível, como a água que nutre a
                  terra antes mesmo da semente brotar...
                </p>
              </div>
              <Button size="lg" className="mt-8 font-bold text-base">
                Continuar Lendo
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
