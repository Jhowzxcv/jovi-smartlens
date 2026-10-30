import {useState} from 'react'
import {estadoInicial,validarEstado,mesclar} from '../utils/intercambio'
export function useCentral() {
  const [erro,setErro] = useState('')
  const [estado,setEstado] = useState(()=>{
    try { const bruto=localStorage.getItem('smartlens:sprint4'); return bruto?validarEstado(JSON.parse(bruto)):estadoInicial() }
    catch { return null }
  })
  function gravar(novo) {
    try { validarEstado(novo); localStorage.setItem('smartlens:sprint4',JSON.stringify(novo)); setEstado(novo); setErro(''); return true }
    catch(e) { setErro(`Não foi possível salvar: ${e.message}`); return false }
  }
  function aceitar(sugestao) { return gravar({...estado,proximo_id:estado.proximo_id+1,capturas:[...estado.capturas,{...sugestao,id:estado.proximo_id,registro:new Date().toLocaleString('pt-BR')}]}) }
  function importar(dados) { try { return gravar(mesclar(estado,dados)) } catch(e) { setErro(e.message); return false } }
  return {estado,erro,setErro,gravar,aceitar,importar}
}
