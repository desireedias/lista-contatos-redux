import styled from 'styled-components'
import variaveis from '../../styles/variaveis'
import * as enums from '../../utils/enums/TipoDeContato'
import { Botao } from '../../styles'

type TagProps = {
  $tag: enums.TipoContato
  $parametro: 'tipo' //atualizando o paramentro sendo o tipo do contato
}

function retornaCorDeFundo(props: TagProps): string {
  if (props.$parametro === 'tipo') {
    if (props.$tag === enums.TipoContato.FAMILIA) return variaveis.verde
    if (props.$tag === enums.TipoContato.AMIGOS) return variaveis.azul
    if (props.$tag === enums.TipoContato.TRABALHO) return variaveis.amarelo
  }
  return '#ccc'
}

export const Card = styled.div`
  max-width: 440px;
  width: 100%;
  background-color: #fcfcfc;
  box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.05);
  padding: 24px;
  margin-bottom: 24px;
  border-radius: 16px;
  margin-bottom: 16px;
  border: 1px solid #f0f0f0;

  &:hover {
    transform: translateY(-2px);
  }

  label {
    display: flex;
    align-items: center;
    margin-bottom: 16px;
  }
`

export const Titulo = styled.input`
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 3px;
  border: none;
  background: transparent;
  width: 100%;
  outline: none;
  color: ${variaveis.corFocus};

  &:disabled {
    color: #2c3e50;
  }
`

export const SelectTag = styled.select`
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  padding: 4px 8px;
  width: 100%;
  font-size: 14px;
  cursor: pointer;
  outline: none;

  &:focus {
    border-color: ${variaveis.corFocus};
  }
`

export const InfosContact = styled.div`
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 16px;
  color: #7f8c8d;

  svg {
    color: #94a3b8;
  }
`

export const IconBadge = styled.button`
  border: none;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  background-color: transparent;
`

export const InputEdicao = styled.input`
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  padding: 4px 8px;
  width: 100%;
  font-size: 14px;
`

export const Tag = styled.span<TagProps>`
  display: inline-block;
  padding: 4px 8px;
  font-size: 10px;
  font-weight: 300;
  color: #272222ff;
  margin-right: 16px;
  margin-bottom: 8px;
  background-color: ${(props) => retornaCorDeFundo(props)};
  border-radius: 8px;
`

export const BarraAcao = styled.div`
  border-top: 1px solid rgba(0, 0, 0, 0.1);
  padding-top: 16px;
`

export const BotaoCancelarRemover = styled(Botao)`
  margin-left: 16px;
  &:hover {
    color: ${variaveis.vermelho};
    border-color: ${variaveis.vermelho};
  }
`
