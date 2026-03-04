import * as enums from '../utils/enums/TipoDeContato'

class Contato {
  nome: string
  tag: enums.TipoContato
  email: string
  telefone: string
  id: number
  favorito?: boolean

  constructor(
    nome: string,
    tag: enums.TipoContato,
    email: string,
    telefone: string,
    id: number,
    favorito: boolean
  ) {
    ;(this.nome = nome),
      (this.tag = tag),
      (this.email = email),
      (this.telefone = telefone),
      (this.id = new Date().getTime()),
      (this.favorito = favorito)
  }
}

export default Contato
