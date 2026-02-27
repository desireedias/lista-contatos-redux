import { useDispatch, useSelector } from 'react-redux'
import * as S from './styles'
import * as enums from '../../utils/enums/TipoDeContato'
import { alterarFiltro } from '../../store/reducers/Filtro'
import { RootReducer } from '../../store'

//isola a lógica de apresentação (contador, legenda)
export type Props = {
  legenda: string
  criterio: 'tipoTag' | 'todos' | 'favoritos'
  valor?: enums.TipoContato
}

const FiltroCard = ({ legenda, criterio, valor }: Props) => {
  const dispatch = useDispatch()
  //utilizando o useSelector para pegar as informaçoes do redux
  const filtro = useSelector((state: RootReducer) => state.filtro)
  const contatos = useSelector((state: RootReducer) => state.contatos)

  //funcão faz uma comparação entre o ESTADO GLOBAL DO REDUX com as PROPRIEDADES(PROPS) recebidas pelos cards
  //ela retorna um valor boleano, e serve para dizer: "Ei, eu sou o filtro que esta selecionado agora?"
  const verificaEstaAtivo = () => {
    const mesmoCriterio = filtro.criterio === criterio
    const mesmoValor = filtro.valor === valor

    return mesmoCriterio && mesmoValor
  }

  //funcao para contar as tarefas - utilizando a mesma logica de filtragem com o metodo length
  const contarTarefas = () => {
    if (criterio === 'todos') return contatos.itens.length
    if (criterio === 'favoritos') {
      return contatos.itens.filter((item) => item.favorito).length
    }
    if (criterio === 'tipoTag') {
      return contatos.itens.filter((item) => item.tag === valor).length
    }
  }

  const filtrar = () => {
    dispatch(
      alterarFiltro({
        criterio,
        valor
      })
    )
  }

  const contador = contarTarefas()
  const ativo = verificaEstaAtivo()

  return (
    <S.Card $ativo={ativo} onClick={filtrar}>
      <S.Contador>{contador}</S.Contador>
      <S.Label>{legenda}</S.Label>
    </S.Card>
  )
}

export default FiltroCard

//próximos passos: 1) ativar a lógica de filtragem ->
