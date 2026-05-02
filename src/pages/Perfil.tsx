import React from 'react'
import useAppStore from '@/stores/useAppStore'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { LogOut, Settings, Shield, BellRing } from 'lucide-react'

export default function Perfil() {
  const { userData } = useAppStore()

  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Seu Perfil</h1>
        <p className="text-muted-foreground text-lg mt-1">
          Gerencie sua conta e configurações de transformação.
        </p>
      </div>

      <Card className="shadow-sm border-2">
        <CardContent className="p-6 md:p-8 flex flex-col md:flex-row items-center gap-6">
          <Avatar className="w-24 h-24 border-4 border-muted shadow-sm">
            <AvatarImage src="https://img.usecurling.com/ppl/medium?seed=99" />
            <AvatarFallback className="text-2xl font-bold">
              {userData.name?.[0] || 'U'}
            </AvatarFallback>
          </Avatar>
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold">{userData.name || 'Usuário SEDEP'}</h2>
            <p className="text-muted-foreground">{userData.email || 'usuario@email.com'}</p>
            <div className="mt-3 flex flex-wrap items-center justify-center md:justify-start gap-2">
              <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-black rounded-full border border-primary/20">
                {userData.role?.toUpperCase() || 'MEMBRO'}
              </span>
              <span className="px-3 py-1 bg-orange-500/10 text-orange-600 text-xs font-bold rounded-full border border-orange-500/20">
                NÍVEL: BROTO
              </span>
            </div>
          </div>
          <Button variant="outline" className="md:ml-auto font-semibold">
            Editar Perfil
          </Button>
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2">
            <BellRing className="w-5 h-5 text-primary" /> Notificações Inteligentes
          </CardTitle>
          <CardDescription>Configure como o Bosque se comunica com você.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label className="text-base font-semibold">Desafio do Dia</Label>
              <p className="text-sm text-muted-foreground">
                Lembretes cruciais para ativar seus 3 Poderes diariamente.
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label className="text-base font-semibold">Sequência em Risco (🔥)</Label>
              <p className="text-sm text-muted-foreground">
                Alertas críticos quando você estiver prestes a perder a sequência.
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label className="text-base font-semibold">Comunidade e Mentoria</Label>
              <p className="text-sm text-muted-foreground">
                Atualizações sobre histórias, novos módulos e mentoria grupal.
              </p>
            </div>
            <Switch />
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        <Card className="shadow-sm hover:bg-muted/50 transition-colors cursor-pointer">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 bg-muted rounded-lg">
              <Settings className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="font-semibold">Configurações Gerais</div>
          </CardContent>
        </Card>
        <Card className="shadow-sm hover:bg-muted/50 transition-colors cursor-pointer">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 bg-muted rounded-lg">
              <Shield className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="font-semibold">Privacidade e Dados</div>
          </CardContent>
        </Card>
      </div>

      <Button
        variant="ghost"
        className="w-full text-destructive hover:bg-destructive/10 hover:text-destructive font-bold py-6"
      >
        <LogOut className="w-5 h-5 mr-2" /> Sair da Conta
      </Button>
    </div>
  )
}
