import { Link } from 'react-router-dom'
import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

export const Circulo = styled(Link)`
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 15px;
  height: 53px;
  padding: 0 16px;
  width: max-content;
  font-size: 40px;
  background-color: ${variaveis.corFocus};
  color: #fff;

  p {
    font-size: 16px;
    margin-left: 8px;
    font-weight: bold;
  }

  @media (max-width: 768px) {
    width: 100%; /* Ocupa a largura total disponível */
    height: auto; /* Deixa a altura fluir com o conteúdo */
    padding: 16px; /* Espaçamento interno */
    border-radius: 15px; /* Formato de retângulo arredondado */
    gap: 8px; /* Espaço entre o ícone e o texto */

    p {
      display: block; /* Mostra o texto apenas no mobile */
      font-size: 16px;
      font-weight: bold;
    }
  }

  &:hover {
    filter: brightness(1.1);
  }
`
