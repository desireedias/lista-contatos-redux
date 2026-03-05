import { Circulo } from './styles'
import { UserPlus } from 'lucide-react'

const BotaoAdicionar = () => (
  <Circulo to="./novo">
    <UserPlus size={28} />
    <p>Adicionar</p>
  </Circulo>
)

export default BotaoAdicionar
