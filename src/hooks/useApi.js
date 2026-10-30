import {useEffect,useState,useCallback} from 'react'
export function useApi(url) {
  const [dados,setDados]=useState(null),[erro,setErro]=useState(''),[carregando,setCarregando]=useState(true),[tentativa,setTentativa]=useState(0)
  useEffect(()=>{
    let ativo=true
    const controller=new AbortController(),tempo=setTimeout(()=>controller.abort(),10000)
    setCarregando(true);setErro('')
    fetch(url,{signal:controller.signal}).then(r=>{if(!r.ok)throw Error('O serviço não respondeu.');return r.json()}).then(d=>{if(ativo)setDados(d)}).catch(e=>{if(ativo)setErro(e.name==='AbortError'?'A consulta demorou demais. Tente novamente.':e.message)}).finally(()=>{clearTimeout(tempo);if(ativo)setCarregando(false)})
    return()=>{ativo=false;clearTimeout(tempo);controller.abort()}
  },[url,tentativa])
  const tentarNovamente=useCallback(()=>setTentativa(n=>n+1),[])
  return {dados,erro,carregando,tentarNovamente}
}
