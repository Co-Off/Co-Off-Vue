import axios from 'axios';

// CRUD genérico de um recurso da API: /api/<recurso>/
export default class CrudService {
  constructor(recurso) {
    this.recurso = recurso;
  }

  // Devolve a página inteira: { page, page_size, total_pages, results }
  async listar(params = {}) {
    const resposta = await axios.get(`/${this.recurso}/`, { params });
    return resposta.data;
  }

  async obter(id) {
    const resposta = await axios.get(`/${this.recurso}/${id}/`);
    return resposta.data;
  }

  async criar(dados) {
    const resposta = await axios.post(`/${this.recurso}/`, dados);
    return resposta.data;
  }

  async atualizar(id, dados) {
    const resposta = await axios.put(`/${this.recurso}/${id}/`, dados);
    return resposta.data;
  }

  async excluir(id) {
    await axios.delete(`/${this.recurso}/${id}/`);
  }
}
