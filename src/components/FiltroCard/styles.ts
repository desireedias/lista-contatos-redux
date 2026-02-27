import styled from 'styled-components'

type Props = {
  $ativo: boolean
}

export const Card = styled.div<Props>`
  padding: 8px;
  border: 1px solid ${(props) => (props.$ativo ? '#00b894' : 'transparent')};
  background-color: ${(props) => (props.$ativo ? '#fff' : 'transparent')};
  color: ${(props) => (props.$ativo ? '#00b894' : '#5e5e5e')};
  border-radius: 8px;
  cursor: pointer;

  &:hover {
    background-color: ${(props) => (props.$ativo ? '#fff' : '#e0e0e0')};
  }
`

export const Contador = styled.span`
  font-weight: bold;
  font-size: 24px;
  display: block;
`
export const Label = styled.span`
  font-size: 14px;
`
