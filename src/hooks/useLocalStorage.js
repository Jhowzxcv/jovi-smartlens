import { useEffect, useState } from 'react'

/**
 * Hook customizado que espelha um estado do React no localStorage do navegador.
 * Assim as capturas simuladas e as mensagens de contato continuam salvas
 * mesmo depois que o usuario fecha a aba.
 *
 * @param {string} chave  chave usada dentro do localStorage
 * @param {*} valorInicial valor usado quando ainda nao existe nada salvo
 * @returns {[*, Function, Function]} valor, funcao de atualizacao e funcao de limpeza
 */
export function useLocalStorage(chave, valorInicial) {
  const [valor, setValor] = useState(() => {
    try {
      const salvo = window.localStorage.getItem(chave)
      return salvo !== null ? JSON.parse(salvo) : valorInicial
    } catch (erro) {
      console.warn(`Nao foi possivel ler "${chave}" do localStorage:`, erro)
      return valorInicial
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(chave, JSON.stringify(valor))
    } catch (erro) {
      console.warn(`Nao foi possivel gravar "${chave}" no localStorage:`, erro)
    }
  }, [chave, valor])

  function limpar() {
    try {
      window.localStorage.removeItem(chave)
    } catch (erro) {
      console.warn(`Nao foi possivel remover "${chave}" do localStorage:`, erro)
    }
    setValor(valorInicial)
  }

  return [valor, setValor, limpar]
}
