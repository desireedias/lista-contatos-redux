import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import * as enums from '../../utils/enums/Tarefa'

//Define a estrutura de dados que o estado terá
type FiltroState = {
  termo?: string
  criterio: 'prioridade' | 'status' | 'todas'
  valor?: enums.Prioridade | enums.Status
}

//o estado começa com o termo de busca vazio e o filtro de categarias desabilitado('todas')
const initialState: FiltroState = {
  termo: '',
  criterio: 'todas'
}

const filtroSlice = createSlice({
  name: 'filtro',
  initialState,
  reducers: {
    //(a action é disparada sempre que o usuario digita no campo e simplesmente atualiza o state.termo com o novo valor -> padrão de um componente controlado)
    alterarTermo: (state, action: PayloadAction<string>) => {
      state.termo = action.payload
    },
    // esta action é disparada quando o usuário seleciona um novo critério de filtragem
    //o PAYLOAD espera um objeto completo do tipo FiltroState
    alterarFiltro: (state, action: PayloadAction<FiltroState>) => {
      state.criterio = action.payload.criterio
      state.valor = action.payload.valor
    }
  }
})

export const { alterarTermo, alterarFiltro } = filtroSlice.actions
export default filtroSlice.reducer
