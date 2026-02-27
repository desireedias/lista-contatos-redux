import { useDispatch } from 'react-redux'
import { FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { BotaoSalvar, Campo, MensagemErro, Mensagem, Botao } from '../../styles'
import { Form, Opcoes, Opcao, ContainerCard } from './style'
import * as enums from '../../utils/enums/TipoDeContato'
import { cadastrar } from '../../store/reducers/contatos'

export const Formulario = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleTelefone = (valor: string) => {
    let v = valor.replace(/\D/g, '') //remove tudo ue não é numero
    v = v.substring(0, 11) //limita para 11 digitos

    // Aplica máscara (xx) x xxxx-xxxx
    v = v.replace(/^(\d{2})(\d)/, '($1) $2') // DDD + primeiro dígito
    v = v.replace(/(\d)(\d{4})$/, '$1-$2') // adiciona hífen antes dos últimos 4 dígitos

    return v
  }

  const [nome, setNome] = useState('')
  const [nomeTocado, setNomeTocado] = useState(false) //para não mostrar o erro antes de digitar

  const [telefone, setTelefone] = useState('')
  const [telefoneTocado, setTelefoneTocado] = useState(false)

  const [email, setEmail] = useState('')
  const [tag, setTag] = useState(enums.TipoContato.AMIGOS)

  //LÓGICA DE ERRO
  const nomeErro = nomeTocado && nome.trim().length < 3
  const telefoneErro = telefoneTocado && telefone.length < 14

  const cadastrarContato = (evento: FormEvent) => {
    evento.preventDefault()

    setNomeTocado(true)
    setTelefoneTocado(true)

    const telefoneRegex = /^\(\d{2}\) \d{4,5}-\d{4}$/
    if (!telefoneRegex.test(telefone)) {
      return
    }

    dispatch(
      cadastrar({
        nome,
        email,
        telefone,
        tag
      })
    )
    navigate('/')
  }

  return (
    <ContainerCard>
      <Mensagem>Novo Contato</Mensagem>
      <Form onSubmit={cadastrarContato}>
        <Campo
          $temErro={nomeErro}
          value={nome}
          onChange={(evento) => setNome(evento.target.value)}
          type="text"
          placeholder="Nome"
          // onBlur={() => setNomeTocado(true)}
        />
        {nomeErro && <MensagemErro>Este Campo é Obrigatório</MensagemErro>}
        <Campo
          value={email}
          onChange={(evento) => setEmail(evento.target.value)}
          type="text"
          placeholder="Endereço de Email"
        />
        <Campo
          $temErro={telefoneErro}
          value={telefone}
          onChange={(evento) =>
            setTelefone(handleTelefone(evento.target.value))
          }
          type="text"
          placeholder="Numero de Telefone"
          // onBlur={() => setTelefoneTocado(true)}
        />
        {telefoneErro && (
          <MensagemErro>Insira número de telefone válido com DDD</MensagemErro>
        )}
        <Opcoes>
          <p>Categoria</p>
          {Object.values(enums.TipoContato).map((tipo) => (
            <Opcao key={tipo}>
              <input
                value={tipo}
                name="tag"
                type="radio"
                id={tipo}
                onChange={(evento) =>
                  setTag(evento.target.value as enums.TipoContato)
                }
                checked={tipo === tag}
                required
              />
              <label htmlFor={tipo}>{tipo}</label>
            </Opcao>
          ))}
        </Opcoes>
        <BotaoSalvar type="submit">Adicionar Contato</BotaoSalvar>
      </Form>
      <Botao onClick={() => navigate('/')} type="button">
        Voltar para Lista
      </Botao>
    </ContainerCard>
  )
}
