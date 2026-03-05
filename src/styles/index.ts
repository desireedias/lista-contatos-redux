import styled, { createGlobalStyle } from 'styled-components'
import variaveis from './variaveis'

type CampoProps = {
  $temErro?: boolean
}

const EstiloGlobal = createGlobalStyle`
*{
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "Roboto", sans-serif;
  list-style: none;
  text-decoration: none;
}

 body{
    background-color: #cccccc96;
    overflow-x: hidden;
  }


`
export const Container = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-height: 100vh;
`

export const MainContainer = styled.main`
  display: grid;
  grid-template-columns: 1fr 1fr;
  justify-items: center;
  gap: 8px;
  align-items: start;
  max-width: 1200px;
  width: 100%;
  padding: 40px;
  margin: 0 auto;

  @media screen and (max-width: 768px) {
    grid-template-columns: 1fr;
    padding: 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
`

export const Mensagem = styled.p`
  display: block;
  margin: 16px 0;
  font-size: 2rem;
  font-weight: 700;
  color: ${variaveis.corFocus};
`

export const Campo = styled.input<CampoProps>`
  padding: 16px 24px;
  font-size: 16px;
  margin-top: 12px;
  border-radius: 16px;
  color: black;
  border: 1px solid
    ${(props) => (props.$temErro ? variaveis.corErro : '#47474766')};
  outline: none;
  cursor: pointer;
  background-color: ${variaveis.branco};
  width: 100%;

  &::placehoder {
    color: ${variaveis.cinza};
  }

  &:focus {
    color: ${variaveis.cinza};
    outline: none;
    cursor: text;
  }
`

export const MensagemErro = styled.span`
  display: block;
  color: ${variaveis.corErro};
  font-size: 12px;
  font-style: italic;
  padding: 4px;
`

export const Botao = styled.button`
  display: inline-block;
  padding: 10px 20px;
  border: 2px solid #e0e0e0;
  border-radius: 30px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  color: #7f8c8d; /* Cinza médio para estado inativo */
  text-transform: capitalize;
  transition: all 0.2s ease;
  background-color: #ffffff;
  transition: all 0.2s;
  cursor: pointer;

  &:hover {
    border-color: ${variaveis.corFocus};
    color: ${variaveis.corFocus};
    background-color: #fafffe;
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }
`
export const BotaoSalvar = styled(Botao)`
  background-color: ${variaveis.corFocus};
  color: #fff;
  border: 2px solid ${variaveis.corFocus};
`

export default EstiloGlobal
