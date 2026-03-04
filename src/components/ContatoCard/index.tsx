import { useDispatch } from 'react-redux'
import { useEffect, useState } from 'react'

import { Pencil, Trash2, Check, X, Mail, Phone } from 'lucide-react'
import * as enums from '../../utils/enums/TipoDeContato'

import * as S from './styles'
import {
  remover,
  editar,
  alternarFavorito
} from '../../store/reducers/contatos'
import ContatoClass from '../../models/Contato'
import { Botao, BotaoSalvar } from '../../styles'
import { Icon } from '../../assets/index'

type Props = ContatoClass

const Contato = ({
  nome: nomeOriginal,
  tag: tagOriginal,
  email: emailOriginal,
  telefone: telefoneOriginal,
  id,
  favorito
}: Props) => {
  const dispatch = useDispatch()

  console.log(`Contato: ${nomeOriginal} | Favorito: ${favorito}`)

  const [estaEditando, setEstaEditanto] = useState(false)

  //estados locais para edição
  const [nome, setNome] = useState(nomeOriginal)
  const [email, setEmail] = useState(emailOriginal)
  const [telefone, setTelefone] = useState(telefoneOriginal)
  const [tag, setTag] = useState(tagOriginal)

  //sincroniza se as props mudarem externamente
  useEffect(() => {
    setNome(nomeOriginal)
    setEmail(emailOriginal)
    setTelefone(telefoneOriginal)
    setTag(tagOriginal)
  }, [nomeOriginal, emailOriginal, telefoneOriginal, tagOriginal, favorito])

  function cancelarEdicao() {
    setEstaEditanto(false)
    setNome(nomeOriginal)
    setEmail(emailOriginal)
    setTelefone(telefoneOriginal)
    setTag(tagOriginal)
  }

  function salvarEdicao() {
    dispatch(
      editar({
        nome,
        tag,
        email,
        telefone,
        id,
        favorito
      })
    )
  }

  const handleSalvar = () => {
    salvarEdicao()
    setEstaEditanto(false)
  }

  const handleRemover = () => {
    const confirmacao = window.confirm(
      `Tem certeza que deseja remover o contato "${nomeOriginal}"?`
    )

    if (confirmacao) {
      dispatch(remover(id))
    }
  }

  return (
    <S.Card>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start'
        }}
      >
        <div>
          {estaEditando ? (
            <S.InputEdicao
              style={{ marginLeft: 30, marginBottom: 8 }}
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />
          ) : (
            <S.Titulo value={nome} />
          )}
          {/* Select para trocar a Tag durante a edição */}

          {estaEditando ? (
            <div style={{ marginLeft: 30, marginBottom: 8 }}>
              <S.SelectTag
                value={tag}
                onChange={(e) => setTag(e.target.value as enums.TipoContato)}
              >
                {Object.values(enums.TipoContato).map((opcao) => (
                  <option key={opcao} value={opcao}>
                    {opcao}
                  </option>
                ))}
              </S.SelectTag>
            </div>
          ) : (
            <>
              <S.Tag $parametro="tipo" $tag={tag}>
                {tag}
              </S.Tag>
            </>
          )}
        </div>
        <S.IconBadge onClick={() => dispatch(alternarFavorito(id))}>
          <Icon
            name={favorito ? 'favoritoSolido' : 'favorito'}
            width={24}
            height={24}
          />
        </S.IconBadge>
      </div>

      <S.InfosContact>
        <Mail size={16} />
        {estaEditando ? (
          <S.InputEdicao
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        ) : (
          <span>{email}</span>
        )}
      </S.InfosContact>

      <S.InfosContact>
        <Phone size={16} />
        {estaEditando ? (
          <S.InputEdicao
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
          />
        ) : (
          <span>{telefone}</span>
        )}
      </S.InfosContact>

      <S.BarraAcao>
        {estaEditando ? (
          <>
            <BotaoSalvar onClick={handleSalvar}>
              <Check size={16} style={{ marginRight: 8 }} /> Salvar
            </BotaoSalvar>

            <S.BotaoCancelarRemover onClick={cancelarEdicao}>
              <X size={16} style={{ marginRight: 8 }} />
              Cancelar
            </S.BotaoCancelarRemover>
          </>
        ) : (
          <>
            <Botao onClick={() => setEstaEditanto(true)}>
              <Pencil size={16} style={{ marginRight: 8 }} /> Editar
            </Botao>
            <S.BotaoCancelarRemover onClick={handleRemover}>
              <Trash2 size={16} style={{ marginRight: 8 }} />
              Remover
            </S.BotaoCancelarRemover>
          </>
        )}
      </S.BarraAcao>
    </S.Card>
  )
}

export default Contato
