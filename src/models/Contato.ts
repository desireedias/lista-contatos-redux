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

// class Contato {
//   titulo: string
//   prioridade: enums.Prioridade
//   status: enums.Status
//   descricao: string
//   id: number

//   constructor(
//     titulo: string,
//     prioridade: enums.Prioridade,
//     status: enums.Status,
//     descricao: string,
//     id: number
//   ) {
//     ;(this.titulo = titulo),
//       (this.prioridade = prioridade),
//       (this.status = status),
//       (this.descricao = descricao),
//       (this.id = id)
//   }
// }

export default Contato
