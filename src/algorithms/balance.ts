export const BALANCE_ALGORITHM_VERSION = 1

export interface BalanceInput {
  id: string
  overall: number
  isGoalkeeper: boolean
}

export interface TeamSplit {
  a: string[]
  b: string[]
  diffPoints: number
}

function combinations(pool: number[], size: number): number[][] {
  if (size === 0) return [[]]
  const result: number[][] = []
  for (let i = 0; i <= pool.length - size; i++) {
    for (const rest of combinations(pool.slice(i + 1), size - 1)) {
      result.push([pool[i], ...rest])
    }
  }
  return result
}

/**
 * Balance por suma de overalls (lógica de potrero: "ellos son menos pero
 * tienen a los mejores"). Con exactamente 2 arqueros, uno por equipo.
 * Devuelve las mejores opciones ordenadas para poder "mezclar de nuevo".
 */
export function balanceTeams(input: BalanceInput[], maxOptions = 5): TeamSplit[] {
  const n = input.length
  if (n < 2) return []
  if (n > 18) return [greedySplit(input)]

  const sizeA = Math.floor(n / 2)
  const even = n % 2 === 0
  // Con equipos del mismo tamaño, fijar al primero en A evita los espejos A↔B.
  const pool = input.map((_, i) => i).slice(even ? 1 : 0)
  const combos = combinations(pool, even ? sizeA - 1 : sizeA).map((c) => (even ? [0, ...c] : c))

  const goalkeepers = input.filter((p) => p.isGoalkeeper).length
  const splits: TeamSplit[] = []
  for (const combo of combos) {
    if (goalkeepers === 2) {
      const inA = combo.filter((i) => input[i].isGoalkeeper).length
      if (inA !== 1) continue
    }
    const inA = new Set(combo)
    const a: string[] = []
    const b: string[] = []
    let sumA = 0
    let sumB = 0
    input.forEach((p, i) => {
      if (inA.has(i)) {
        a.push(p.id)
        sumA += p.overall
      } else {
        b.push(p.id)
        sumB += p.overall
      }
    })
    splits.push({ a, b, diffPoints: Math.abs(sumA - sumB) })
  }
  splits.sort((x, y) => x.diffPoints - y.diffPoints)
  return splits.slice(0, maxOptions)
}

/** Para planteles gigantes: los mejores primero, cada uno al equipo más liviano. */
function greedySplit(input: BalanceInput[]): TeamSplit {
  const sorted = [...input].sort(
    (x, y) => Number(y.isGoalkeeper) - Number(x.isGoalkeeper) || y.overall - x.overall,
  )
  const cap = Math.ceil(input.length / 2)
  const a: string[] = []
  const b: string[] = []
  let sumA = 0
  let sumB = 0
  for (const p of sorted) {
    const toA = a.length < cap && (b.length >= cap || sumA <= sumB)
    if (toA) {
      a.push(p.id)
      sumA += p.overall
    } else {
      b.push(p.id)
      sumB += p.overall
    }
  }
  return { a, b, diffPoints: Math.abs(sumA - sumB) }
}
