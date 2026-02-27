import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import Contato from '../../models/Contato'
import * as enums from '../../utils/enums/TipoDeContato'

type ContatoState = {
  itens: Contato[]
}

const initialState: ContatoState = {
  itens: [
    {
      nome: 'Maria Julia',
      tag: enums.TipoContato.FAMILIA,
      email: 'mariajulia@email.com',
      telefone: '(19) 99999-9999',
      id: 1,
      favorito: false
    },
    {
      nome: 'Carlos Eduardo',
      tag: enums.TipoContato.TRABALHO,
      email: 'carlos.edu@empresa.com',
      telefone: '(11) 98888-7777',
      favorito: false,
      id: 2
    },
    {
      nome: 'Ana Beatriz',
      tag: enums.TipoContato.AMIGOS,
      email: 'anabea@gmail.com',
      telefone: '(21) 97777-6666',
      favorito: false,
      id: 3
    },
    {
      nome: 'Ricardo Alves',
      tag: enums.TipoContato.FAMILIA,
      email: 'ricardinho@email.com',
      telefone: '(31) 96666-5555',
      favorito: false,
      id: 4
    },
    {
      nome: 'Fernanda Lima',
      tag: enums.TipoContato.TRABALHO,
      email: 'fernanda.lima@escritorio.com',
      telefone: '(41) 95555-4444',
      favorito: false,
      id: 5
    },
    {
      nome: 'Lucas Oliveira',
      tag: enums.TipoContato.AMIGOS,
      email: 'lucas.oli@outlook.com',
      telefone: '(51) 94444-3333',
      favorito: false,
      id: 6
    }
  ]
}

const contatoSlice = createSlice({
  name: 'contatos',
  initialState,

  reducers: {
    //PAYLOAD = INFORMAÇÃO CARREGADA
    remover: (state, action: PayloadAction<number>) => {
      state.itens = state.itens.filter(
        (contato) => contato.id !== action.payload
      )
    },
    editar: (state, action: PayloadAction<Contato>) => {
      //encontra o indice da tarefa
      const indexContato = state.itens.findIndex(
        (t) => t.id === action.payload.id
      )
      if (indexContato >= 0) {
        //os colchetes são usados para acessar um elemento especifico dentro de um array.
        state.itens[indexContato] = action.payload
      } // state.itens = array de listas
      //[indexTarefa] = usa o valor numérico armazenado em indexTarefa para apontar para a celula de memória onde a tarefa antiga esta loalizada no array
      //= action.payload : a tarefa antiga é substituida pela nova versão da tarefa (action.payload) enviada pelo componenent React
    },
    alternarFavorito: (state, action: PayloadAction<number>) => {
      const contatoParaFavoritar = state.itens.find(
        (contato) => contato.id === action.payload
      )
      if (contatoParaFavoritar) {
        //O símbolo de exclamação (!) no JavaScript é o operador de negação (NOT). Ele inverte um valor booleano: se é true, vira false se é false, vira true = comum para botoes de toggle
        contatoParaFavoritar.favorito = !contatoParaFavoritar.favorito
      }
    },
    cadastrar: (state, action: PayloadAction<Omit<Contato, 'id'>>) => {
      const contatoJaExiste = state.itens.find(
        (contato) =>
          contato.nome.toLowerCase() === action.payload.nome.toLowerCase()
      )
      if (contatoJaExiste) {
        alert('Já existe uma contato com esse nome')
      } else {
        const ultimoContato = state.itens[state.itens.length - 1]
        const novoId = ultimoContato ? ultimoContato.id + 1 : 1

        const novoContato = {
          ...action.payload,
          id: novoId,
          favorito: false
        }
        state.itens.push(novoContato)
      }
    }
  }
})

export const { remover, editar, cadastrar, alternarFavorito } =
  contatoSlice.actions
export default contatoSlice.reducer
