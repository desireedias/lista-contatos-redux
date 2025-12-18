import { useDispatch } from 'react-redux'
import { FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { BotaoSalvar, Campo, MainContainer, Mensagem } from '../../styles'
import { Form, Opcoes, Opcao } from './style'
import * as enums from '../../utils/enums/Tarefa'
import { cadastar } from '../../store/reducers/Tarefa'

export const Formulario = () => {
  const [titulo, setTitulo] = useState('')
  const [descricao, setDescricao] = useState('')
  const [prioridade, setPrioridade] = useState(enums.Prioridade.NORMAL)

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const cadastrarTarefa = (evento: FormEvent) => {
    evento.preventDefault()

    dispatch(
      cadastar({
        titulo,
        prioridade,
        descricao,
        status: enums.Status.PENDENTE
      })
    )
    navigate('/')
  }

  return (
    <MainContainer>
      <Mensagem>Nova Tarefa</Mensagem>
      <Form onSubmit={cadastrarTarefa}>
        <Campo
          value={titulo}
          onChange={(evento) => setTitulo(evento.target.value)}
          type="text"
          placeholder="Título"
        />
        <Campo
          value={descricao}
          onChange={(evento) => setDescricao(evento.target.value)}
          as="textarea"
          placeholder="Descrição da tarefa"
        />
        <Opcoes>
          <p>Prioridade</p>
          {Object.values(enums.Prioridade).map((prio) => (
            <Opcao key={prio}>
              <input
                value={prio}
                name="prioridade"
                type="radio"
                id={prio}
                onChange={(evento) =>
                  setPrioridade(evento.target.value as enums.Prioridade)
                }
                checked={prio === enums.Prioridade.NORMAL}
                required
              />{' '}
              <label htmlFor={prio}>{prio}</label>
            </Opcao>
          ))}
        </Opcoes>
        <BotaoSalvar type="submit">Cadastrar</BotaoSalvar>
      </Form>
    </MainContainer>
  )
}
