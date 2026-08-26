// Funcoes auxiliares que simulam a leitura da cena feita pelo SmartLens.
// Concentram o uso de Math (randomizacao, arredondamento, min/max, potencia).

import { MODOS_SMARTLENS } from '../data/conteudo.js'

/** Sorteia um dos modos do SmartLens usando Math.random + Math.floor. */
export function sortearModo() {
  const indice = Math.floor(Math.random() * MODOS_SMARTLENS.length)
  return MODOS_SMARTLENS[indice]
}

/** Gera um numero aleatorio dentro de um intervalo, com casas decimais controladas. */
export function aleatorioEntre(minimo, maximo, casas = 0) {
  const bruto = Math.random() * (maximo - minimo) + minimo
  const fator = Math.pow(10, casas)
  return Math.round(bruto * fator) / fator
}

/** Confianca da deteccao: valor de 78% a 99%, sempre arredondado e limitado. */
export function calcularConfianca() {
  const bruta = aleatorioEntre(78, 99, 1)
  return Math.min(99.9, Math.max(0, bruta))
}

/**
 * Monta os parametros tecnicos que apareceriam no visor da camera.
 * Cada valor usa Math para simular a leitura automatica do sensor.
 */
export function gerarParametros(modoId) {
  // Cada modo trabalha em uma faixa diferente de ISO, distancia e obturador.
  const faixas = {
    macro: { iso: [50, 400], abertura: [1.8, 2.8], obturador: [90, 320], distancia: [2, 9] },
    noturno: { iso: [1600, 6400], abertura: [1.6, 1.9], obturador: [2, 15], distancia: [80, 600] },
    retrato: { iso: [100, 800], abertura: [1.6, 2.2], obturador: [60, 250], distancia: [60, 200] },
    documento: { iso: [100, 640], abertura: [2.0, 2.8], obturador: [50, 180], distancia: [25, 70] },
    paisagem: { iso: [50, 200], abertura: [2.2, 4.0], obturador: [250, 2000], distancia: [400, 5000] },
    movimento: { iso: [200, 1600], abertura: [1.8, 2.4], obturador: [500, 4000], distancia: [100, 800] },
  }

  const faixa = faixas[modoId] ?? faixas.macro

  return {
    iso: Math.round(aleatorioEntre(...faixa.iso) / 50) * 50,
    abertura: aleatorioEntre(...faixa.abertura, 1),
    obturador: Math.max(1, Math.round(aleatorioEntre(...faixa.obturador))),
    distancia: aleatorioEntre(...faixa.distancia, 1),
    megapixels: Math.round(aleatorioEntre(50, 200) / 10) * 10,
  }
}

/**
 * Cria uma captura completa a partir do modo sorteado.
 * @param {number} numeroFrame posicao da foto na sequencia do rolo
 */
export function gerarCaptura(numeroFrame) {
  const modo = sortearModo()
  const parametros = gerarParametros(modo.id)

  return {
    id: `${modo.id}-${performance.now().toFixed(3)}-${Math.floor(Math.random() * 1000)}`,
    frame: String(numeroFrame).padStart(3, '0'),
    modoId: modo.id,
    modo: modo.nome,
    cena: modo.cena,
    dica: modo.dica,
    cores: modo.cores,
    confianca: calcularConfianca(),
    ...parametros,
  }
}

/** Devolve o id da captura com maior confianca — o "keeper" da folha de contato. */
export function melhorCaptura(capturas) {
  if (capturas.length === 0) return null

  return capturas.reduce((melhor, atual) =>
    atual.confianca > melhor.confianca ? atual : melhor,
  ).id
}

/** Media de confianca das capturas ja salvas (arredondada em 1 casa). */
export function mediaConfianca(capturas) {
  if (capturas.length === 0) return 0
  const soma = capturas.reduce((total, captura) => total + captura.confianca, 0)
  return Math.round((soma / capturas.length) * 10) / 10
}

/** Conta quantas vezes cada modo foi usado e devolve o mais frequente. */
export function modoMaisUsado(capturas) {
  if (capturas.length === 0) return '—'

  const contagem = {}
  capturas.forEach((captura) => {
    contagem[captura.modo] = (contagem[captura.modo] || 0) + 1
  })

  return Object.keys(contagem).reduce((maior, atual) =>
    contagem[atual] > contagem[maior] ? atual : maior,
  )
}

/** Segundos economizados: estimativa de 4,2s por modo nao procurado em menu. */
export function tempoEconomizado(quantidade) {
  return Math.round(quantidade * 4.2 * 10) / 10
}

/** Mostra a distancia em cm ate 1 metro e em metros a partir dai. */
export function formatarDistancia(centimetros) {
  if (centimetros < 100) return `${centimetros} cm`
  return `${Math.round(centimetros / 10) / 10} m`
}
