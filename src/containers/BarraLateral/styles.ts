import styled from 'styled-components'
import { Campo } from '../../styles'
import variaveis from '../../styles/variaveis'

export const BarraSuperior = styled.header`
  padding: 16px;
  background-color: ${variaveis.branco};
  width: 100%;
  justify-content: space-between;
  position: relative;

  ${Campo} {
    display: inline-block;
    width: 100%;
    margin-top: 0;

    &::placeholder {
      color: ${variaveis.cinza};
    }
  }
`

export const FlexContainerHeader = styled.div`
  display: grid;
  padding: 16px;
  border-radius: 15px;
  place-items: center;
  grid-template-columns: 1fr 1.2fr 1fr;
  background-color: ${variaveis.roxo};
  color: ${variaveis.branco};

  h2 {
    font-size: 28px;
  }

  @media screen and (max-width: 768px) {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
`

export const Filtro = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: row;
  gap: 12px;
  margin-top: 16px;

  @media screen and (max-width: 768px) {
    gap: 0;
  }
`
