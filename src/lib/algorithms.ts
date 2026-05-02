export const getTreeState = (points: number) => {
  if (points <= 200) return { name: 'Semente', icon: '🌱', level: '0-2/10' }
  if (points <= 400) return { name: 'Broto', icon: '🌿', level: '3-4/10' }
  if (points <= 600) return { name: 'Árvore Jovem', icon: '🌳', level: '5-6/10' }
  if (points <= 800) return { name: 'Árvore Madura', icon: '🌳🌳', level: '7-8/10' }
  return { name: 'Árvore Frutífera', icon: '🌳🍎', level: '9-10/10' }
}

export const getCentralTreeHealth = (trees: { [key: string]: number }) => {
  const vals = Object.values(trees).map((v) => v / 100)
  const avg = vals.reduce((a, b) => a + b, 0) / vals.length
  const variance = vals.reduce((a, b) => a + Math.pow(b - avg, 2), 0) / vals.length
  const stdDev = Math.sqrt(variance)

  const equilibrium = Math.max(0, 10 - stdDev * 2)
  const health = avg * 0.7 + equilibrium * 0.3

  let status = 'CRISE'
  let color = 'text-red-500'
  let animation = 'animate-shake'

  if (health >= 8) {
    status = 'BRILHANTE'
    color = 'text-green-500'
    animation = 'animate-pulse'
  } else if (health >= 6) {
    status = 'SAUDÁVEL'
    color = 'text-green-500'
    animation = 'animate-none'
  } else if (health >= 4) {
    status = 'ALERTA'
    color = 'text-yellow-500'
    animation = 'animate-bounce'
  }

  return {
    health: health.toFixed(1),
    equilibrium: equilibrium.toFixed(1),
    status,
    color,
    animation,
  }
}

export const DIMENSIONS = [
  { key: 'purpose', label: 'Propósito', color: '#9333EA' },
  { key: 'mental', label: 'Saúde Mental', color: '#1E3A8A' },
  { key: 'emotional', label: 'Saúde Emocional', color: '#EC4899' },
  { key: 'physical', label: 'Saúde Física', color: '#16A34A' },
  { key: 'relationships', label: 'Relacionamentos', color: '#F97316' },
  { key: 'prosperity', label: 'Trabalho', color: '#EAB308' },
]
