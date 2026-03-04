import { useSelector } from 'react-redux'
import Contato from '../../components/ContatoCard'
import { MainContainer } from '../../styles/index'
import { RootReducer } from '../../store'

const ListaDeContatos = () => {
  const { itens } = useSelector((state: RootReducer) => state.contatos)
  const { termo, criterio, valor } = useSelector(
    (state: RootReducer) => state.filtro
  )

  const FiltrarContato = () => {
    let contatosFiltrados = itens
    if (termo !== undefined) {
      contatosFiltrados = contatosFiltrados.filter(
        (item) => item.nome.toLowerCase().search(termo.toLowerCase()) >= 0
      )
      if (criterio === 'favoritos') {
        contatosFiltrados = contatosFiltrados.filter((item) => item.favorito)
      } else if (criterio === 'tipoTag') {
        contatosFiltrados = contatosFiltrados.filter(
          (item) => item.tag === valor
        )
      }
      return contatosFiltrados
    } else {
      return itens
    }
  }

  const contatos = FiltrarContato()

  return (
    <MainContainer>
      {contatos.map((t) => (
        <Contato
          key={t.id}
          id={t.id}
          nome={t.nome}
          telefone={t.telefone}
          email={t.email}
          tag={t.tag}
          favorito={t.favorito}
        />
      ))}
    </MainContainer>
  )
}

export default ListaDeContatos
