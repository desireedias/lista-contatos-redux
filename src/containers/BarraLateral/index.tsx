import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import FiltroCard from '../../components/FiltroCard'
import * as S from './styles'
import { RootReducer } from '../../store'
import { alterarTermo } from '../../store/reducers/Filtro'
import * as enums from '../../utils/enums/TipoDeContato'
import { Botao, Campo } from '../../styles'
import BotaoAdicionar from '../../components/BotaoAdicionar'
import { Contact } from 'lucide-react'

type Props = {
  mostrarFiltros: boolean
}

const BarraLateral = ({ mostrarFiltros }: Props) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  //lÊ o valor atual do termo de busca do redux
  const { termo } = useSelector((state: RootReducer) => state.filtro)
  return (
    <S.BarraSuperior>
      <div>
        {mostrarFiltros ? (
          <div>
            <S.FlexContainerHeader>
              <h2>
                <Contact
                  size={36}
                  style={{ marginRight: '8px', verticalAlign: 'middle' }}
                />
                Contatos
              </h2>
              <Campo
                type="text"
                placeholder="Buscar contato"
                value={termo}
                onChange={(evento) =>
                  dispatch(alterarTermo(evento.target.value))
                }
              />
              <BotaoAdicionar />
            </S.FlexContainerHeader>
            <S.Filtro>
              <FiltroCard
                valor={enums.TipoContato.FAMILIA}
                criterio="tipoTag"
                legenda="Família"
              />
              <FiltroCard
                valor={enums.TipoContato.TRABALHO}
                criterio="tipoTag"
                legenda="Trabalho"
              />
              <FiltroCard
                valor={enums.TipoContato.AMIGOS}
                criterio="tipoTag"
                legenda="Amigos"
              />
              <FiltroCard criterio="favoritos" legenda="Favoritos" />
              <FiltroCard criterio="todos" legenda="todos" />
            </S.Filtro>
          </div>
        ) : (
          <Botao onClick={() => navigate('/')} type="button">
            Voltar a lista de tarefas
          </Botao>
        )}
        {/* o dispatch dispara a ação 'aterarTermo a cada tecla digitada, atualizando o Redux */}
      </div>
    </S.BarraSuperior>
  )
}
export default BarraLateral
