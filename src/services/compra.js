import axios from 'axios';
import CrudService from './crud';

export default class CompraService extends CrudService {
  constructor() {
    super('compras');
  }

  // criar() recebe { itens: [{ produto, quantidade }] }; o usuário e o preço vêm do servidor.
  // finalizar() confere o estoque de todos os itens e baixa tudo de uma vez (ou nada).
  async finalizar(id) {
    const resposta = await axios.post(`/compras/${id}/finalizar/`);
    return resposta.data;
  }
}
