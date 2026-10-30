export const MODOS = ['macro', 'noturno', 'retrato', 'documento', 'paisagem', 'esportivo']
export const NOMES = { macro: 'Super Macro', noturno: 'Noturno Pro', retrato: 'Retrato', documento: 'Documento', paisagem: 'Paisagem HDR', esportivo: 'Esportivo' }
export const estadoInicial = () => ({ versao: 1, proximo_id: 1, capturas: [], preferencias: Object.fromEntries(MODOS.map(m => [m, true])) })
export function validarEstado(e) {
  if (!e || e.versao !== 1 || !Array.isArray(e.capturas) || e.capturas.length > 10000 || !Number.isSafeInteger(e.proximo_id) || e.proximo_id < 1) throw Error('Arquivo SmartLens inválido. Use o JSON exportado pelo Python ou por esta Central.')
  if (!e.preferencias || Object.keys(e.preferencias).length !== MODOS.length || MODOS.some(m => typeof e.preferencias[m] !== 'boolean')) throw Error('Preferências inválidas no arquivo.')
  const ids = new Set()
  const limites = { confianca: [0,100], distancia: [1,10000], luminosidade: [0,100000], iso: [1,12800], abertura: [0.5,32], obturador: [1,100000] }
  for (const c of e.capturas) {
    if (!c || !Number.isSafeInteger(c.id) || c.id < 1 || c.id >= e.proximo_id || ids.has(c.id) || !MODOS.includes(c.modo_id)) throw Error('Captura com ID ou modo inválido.')
    ids.add(c.id)
    for (const k of ['modo', 'registro']) if (typeof c[k] !== 'string' || !c[k].length || c[k].length > 120) throw Error(`Campo ${k} inválido.`)
    for (const [k,[a,b]] of Object.entries(limites)) if (typeof c[k] !== 'number' || !Number.isFinite(c[k]) || c[k] < a || c[k] > b) throw Error(`Valor inválido em ${k}.`)
  }
  return e
}
export function detectar({distancia, luminosidade, velocidade, rosto, texto}, preferencias) {
  const candidatos = []
  if (distancia <= 10) candidatos.push(['macro', 82 + (1-distancia/10)*17])
  if (texto) candidatos.push(['documento',88])
  if (rosto) candidatos.push(['retrato',86])
  if (velocidade >= 12) candidatos.push(['esportivo',80+Math.min((velocidade-12)/30,1)*16])
  if (luminosidade <= 30) candidatos.push(['noturno',81+(1-luminosidade/30)*17])
  if (distancia >= 300 && luminosidade > 200) candidatos.push(['paisagem',84])
  candidatos.sort((a,b)=>b[1]-a[1])
  const melhor = candidatos[0]
  if (!melhor) return { mensagem: 'Nenhum contexto reconhecido. Continue no modo automático ou ajuste os valores.' }
  if (!preferencias[melhor[0]]) return { mensagem: `O modo ${NOMES[melhor[0]]} está desativado nas preferências. O controle manual continua disponível.` }
  if (melhor[1] < 80) return { mensagem: 'Confiança insuficiente. Nenhum modo foi aplicado.' }
  const faixas = { macro:[50,400,1.8,2.8], noturno:[1600,6400,1.6,1.9], retrato:[100,800,1.6,2.2], documento:[100,640,2,2.8], paisagem:[50,200,2.2,4], esportivo:[200,1600,1.8,2.4] }
  const [mi,ma,ab,ac] = faixas[melhor[0]], esc = Math.max(0, Math.min(1,1-luminosidade/400))
  return { modo_id:melhor[0], modo:NOMES[melhor[0]], confianca:Math.round(melhor[1]*10)/10, distancia, luminosidade, iso:Math.round((mi+(ma-mi)*esc)/50)*50, abertura:Math.round((ac-(ac-ab)*esc)*10)/10, obturador:Math.max(2,Math.min(4000,Math.round(luminosidade*2))) }
}
export function mesclar(atual, recebido) {
  validarEstado(recebido)
  if (atual.capturas.length + recebido.capturas.length > 10000) throw Error('Limite de 10000 leituras excedido.')
  let proximo = atual.proximo_id
  const novas = recebido.capturas.map(c=>({...c,id:proximo++}))
  return validarEstado({...atual, proximo_id:proximo, capturas:[...atual.capturas,...novas]})
}
