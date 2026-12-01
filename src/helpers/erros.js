// Transforma as respostas de erro da API (padrão do DRF) em texto para mostrar na tela.

function achatar(dados, prefixo = '') {
  if (dados == null) return [];
  if (typeof dados === 'string') return [prefixo ? `${prefixo}: ${dados}` : dados];
  if (typeof dados === 'number') return [String(dados)];
  if (Array.isArray(dados)) return dados.flatMap((item) => achatar(item, prefixo));
  return Object.entries(dados).flatMap(([campo, valor]) =>
    achatar(valor, campo === 'detail' || campo === 'non_field_errors' ? prefixo : campo),
  );
}

export function mensagemDeErro(erro) {
  const resposta = erro?.response;
  if (!resposta) {
    return 'Não foi possível falar com o servidor. Verifique a conexão e tente de novo.';
  }

  const { status, data } = resposta;

  // Regra de estoque da compra: {detail, produto, disponivel, solicitado}
  if (data?.detail === 'Estoque insuficiente' && data.produto) {
    return `Estoque insuficiente de "${data.produto}": há ${data.disponivel} disponível(is) e você pediu ${data.solicitado}.`;
  }

  if (status === 401) return 'Sua sessão expirou. Entre novamente.';
  if (status === 403) return 'Você não tem permissão para esta operação.';
  if (status === 404) return 'Registro não encontrado.';
  if (status >= 500) return 'Erro no servidor. Tente novamente em instantes.';

  const textos = achatar(data);
  return textos.length ? textos.join(' ') : 'Não foi possível concluir a operação.';
}
