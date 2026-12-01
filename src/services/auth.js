import axios from 'axios';

export default class AuthService {
  async login(email, password) {
    const resposta = await axios.post('/token/', { email, password });
    return resposta.data; // { access, refresh }
  }

  async registrar(dados) {
    const resposta = await axios.post('/registro/', dados);
    return resposta.data;
  }

  async renovar(refresh) {
    const resposta = await axios.post('/token/refresh/', { refresh });
    return resposta.data; // { access }
  }

  async me() {
    const resposta = await axios.get('/usuarios/me/');
    return resposta.data;
  }
}
