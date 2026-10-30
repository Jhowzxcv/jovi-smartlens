import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {estadoInicial,validarEstado,mesclar,detectar} from '../src/utils/intercambio.js'
test('IDs importados são únicos e crescentes',()=>{
  const e=estadoInicial(),c={...detectar({distancia:2.4,luminosidade:250,velocidade:0,rosto:false,texto:false},e.preferencias),id:1,registro:'29/10/2026 21:00'}
  const origem={...e,proximo_id:2,capturas:[c]}
  const resultado=mesclar(origem,origem)
  assert.deepEqual(resultado.capturas.map(c=>c.id),[1,2]);assert.equal(resultado.proximo_id,3)
})
test('JSON Python e React usam o mesmo contrato',()=>{
  const python=JSON.parse(fs.readFileSync('test/exemplo_python.json','utf8'))
  assert.equal(validarEstado(python).capturas[0].modo_id,'macro')
  const resultado=mesclar(estadoInicial(),python)
  fs.writeFileSync('test/retorno_react.json',JSON.stringify(resultado,null,2))
})
test('Dados inválidos e IDs duplicados são recusados',()=>{
  const e=estadoInicial(),c={...detectar({distancia:2.4,luminosidade:250,velocidade:0},e.preferencias),id:1,registro:'teste'}
  assert.throws(()=>validarEstado({...e,proximo_id:2,capturas:[c,c]}))
  assert.throws(()=>validarEstado({...e,proximo_id:2,capturas:[{...c,confianca:NaN}]}))
})
test('Sugestão desativada não é aplicada',()=>{
  const e=estadoInicial();e.preferencias.macro=false
  assert.ok(detectar({distancia:2,luminosidade:250,velocidade:0},e.preferencias).mensagem)
})
