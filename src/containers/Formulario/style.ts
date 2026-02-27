import styled from 'styled-components'

export const Form = styled.form`
  max-width: 547px;
  width: 100%;
  font-weight: bold;
  font-weight: 300;
  font-size: 14px;
  color: #47474766;
  margin-bottom: 40px;

  placehoder {
    font-weight: 300;
  }
`
export const ContainerCard = styled.section`
  max-width: 540px;
  padding: 40px;
  width: 90%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
  background-color: #fff;
  border-radius: 16px;
  margin: 2rem auto;
`

export const Opcoes = styled.div`
  margin: 16px;
  margin-bottom: 16px;
  font-weight: bold;
  color: #4747478e;

  p {
    margin-bottom: 6px;
    color: #4747478e;
  }

  label {
    margin: 0 6px 0 3px;
    color: #4747478e;
  }
`

export const Opcao = styled.div`
  display: inline-block;
  text-transform: capitalize;
`
