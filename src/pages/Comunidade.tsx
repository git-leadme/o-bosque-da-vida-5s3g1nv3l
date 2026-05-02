import React from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Heart, MessageCircle, Share2, Award } from 'lucide-react'

export default function Comunidade() {
  const posts = [
    {
      id: 1,
      name: 'João Silva',
      time: '2h atrás',
      role: 'Gestor',
      content:
        'Hoje completei meu 10º dia seguido de desafios! Sinto que minha clareza de propósito aumentou absurdamente. O "Eu Quero" está ativado e as reuniões na empresa mudaram completamente de tom. 🔥',
      likes: 12,
      comments: 3,
    },
    {
      id: 2,
      name: 'Maria Souza',
      time: '5h atrás',
      role: 'Profissional de RH',
      content:
        'Fiz a prática de autocompaixão do módulo "Eu Mereço". Foi transformador poder olhar para minhas falhas sem julgamento. Recomendo muito o capítulo 7 do livro!',
      likes: 24,
      comments: 7,
    },
    {
      id: 3,
      name: 'Carlos Mendes',
      time: 'Ontem',
      role: 'Empreendedor',
      content: 'A árvore do meu Propósito chegou no nível "Madura" hoje! Muito orgulho da jornada.',
      likes: 45,
      comments: 12,
    },
  ]

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto grid lg:grid-cols-3 gap-8 animate-fade-in">
      <div className="lg:col-span-2 space-y-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Comunidade SEDEP</h1>
          <p className="text-muted-foreground text-lg mt-1">
            Interdependência: Crescemos juntos através de histórias reais.
          </p>
        </div>

        <Card className="shadow-sm border-2">
          <CardContent className="p-5">
            <textarea
              className="w-full p-4 rounded-xl bg-muted/50 resize-none outline-none focus:bg-background border transition-colors text-base"
              rows={3}
              placeholder="Compartilhe sua transformação de hoje com o grupo..."
            />
            <div className="flex justify-between items-center mt-3">
              <span className="text-xs text-muted-foreground">
                Compartilhar histórias ativa a árvore de Relacionamentos.
              </span>
              <Button size="sm" className="font-bold">
                Publicar História
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-5">
          {posts.map((post) => (
            <Card key={post.id} className="shadow-sm">
              <CardContent className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-12 h-12 border">
                      <AvatarImage
                        src={`https://img.usecurling.com/ppl/thumbnail?seed=${post.id + 100}`}
                      />
                      <AvatarFallback>{post.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-bold text-base leading-tight">{post.name}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        {post.role} <span className="w-1 h-1 rounded-full bg-muted-foreground/50" />{' '}
                        {post.time}
                      </p>
                    </div>
                  </div>
                </div>
                <p className="text-foreground leading-relaxed text-[15px]">{post.content}</p>
                <div className="flex items-center gap-6 pt-2 border-t text-sm font-medium text-muted-foreground">
                  <button className="flex items-center gap-2 hover:text-primary transition-colors py-2">
                    <Heart className="w-4 h-4" /> {post.likes}
                  </button>
                  <button className="flex items-center gap-2 hover:text-primary transition-colors py-2">
                    <MessageCircle className="w-4 h-4" /> {post.comments}
                  </button>
                  <button className="flex items-center gap-2 hover:text-primary transition-colors py-2 ml-auto">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <Card className="shadow-sm border-2 bg-gradient-to-b from-card to-muted/20">
          <CardHeader className="pb-4 border-b">
            <CardTitle className="flex items-center gap-2">
              <Award className="w-5 h-5 text-orange-500" /> Top Multiplicadores
            </CardTitle>
            <CardDescription>Líderes de transformação da semana</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`font-bold w-5 text-center ${i === 1 ? 'text-orange-500' : i === 2 ? 'text-gray-400' : i === 3 ? 'text-amber-700' : 'text-muted-foreground'}`}
                    >
                      {i}
                    </span>
                    <Avatar className="w-10 h-10 border">
                      <AvatarImage
                        src={`https://img.usecurling.com/ppl/thumbnail?seed=${i + 10}`}
                      />
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-semibold">Usuário {i}</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-sm font-black text-primary">{1250 - i * 50}</span>
                    <span className="text-[10px] text-muted-foreground">pontos</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
