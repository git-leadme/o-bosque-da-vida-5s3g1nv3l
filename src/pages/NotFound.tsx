import { useLocation, Link } from 'react-router-dom'
import { useEffect } from 'react'
import { Button } from '@/components/ui/button'

const NotFound = () => {
  const location = useLocation()

  useEffect(() => {
    console.error('404 Erro: Usuário tentou acessar uma rota inexistente:', location.pathname)
  }, [location.pathname])

  return (
    <div className="flex-1 min-h-[80vh] flex flex-col items-center justify-center p-4 bg-background text-foreground">
      <div className="text-center space-y-6 max-w-md animate-fade-in-up">
        <div className="text-8xl md:text-9xl filter drop-shadow-lg mb-4">🌳</div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-primary">
          Caminho não encontrado
        </h1>
        <p className="text-lg text-muted-foreground">
          Parece que você se perdeu no Bosque da Vida. A página que você está procurando não existe
          ou foi movida.
        </p>
        <div className="pt-4">
          <Button asChild size="lg" className="font-bold text-base w-full md:w-auto">
            <Link to="/">Voltar para o Início</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}

export default NotFound
