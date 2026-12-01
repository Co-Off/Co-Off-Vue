import CrudService from './crud';

// Parâmetros aceitos em listar(): search, ordering, categorias, ingredientes,
// preco_min, preco_max, page e page_size.
export default class ProdutoService extends CrudService {
  constructor() {
    super('produtos');
  }
}
