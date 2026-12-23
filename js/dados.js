/* Catálogo da Closet Fab.
   Nomes, preços, tamanhos e quantidade de cores vêm das legendas do @closet_fab (dezembro de 2026).
   Peça sem preço publicado aparece como "Preço no WhatsApp": para mostrar o valor, preencha `preco`.
   v: [nome da cor, grupo do filtro, cor do fundo, recorte, foto de detalhe] */
window.LOJA = { whats: '5581979106517' };

window.CORES = [
  ['vermelho', 'Vermelho', '#d3202b'], ['rosa', 'Rosa', '#f0a3ad'], ['laranja', 'Laranja', '#ee6a24'],
  ['amarelo', 'Amarelo', '#f1cf4b'], ['verde', 'Verde', '#3f7d4f'], ['azul', 'Azul', '#3b73b9'],
  ['lilas', 'Lilás', '#b9a4cf'], ['terra', 'Marrom e bege', '#97663a'], ['claro', 'Branco e off-white', '#ffffff'], ['preto', 'Preto', '#15150f']
];

window.PECAS = [
  { id: 'peplum', nome: 'Peplum de tricô', cat: 'blusas', preco: 99.9, v: [
    ['Laranja', 'laranja', '#f58345', 'peplum_04', 'peplum_04'], ['Amarelo', 'amarelo', '#f6dc74', 'peplum_09', 'peplum_09'],
    ['Verde-claro', 'verde', '#c3d79b', 'peplum_12', 'peplum_12'], ['Azul', 'azul', '#a9c8e4', 'peplum_11', 'peplum_11'],
    ['Lilás', 'lilas', '#cdbbe0', 'peplum_05', 'peplum_05'], ['Rosê', 'rosa', '#f3b9a4', 'peplum_03', 'peplum_03'],
    ['Caramelo', 'terra', '#d29a5e', 'peplum_06', 'peplum_06'], ['Marrom', 'terra', '#a87a5c', 'peplum_10', 'peplum_10'],
    ['Verde-militar', 'verde', '#8b9d70', 'peplum_02', 'peplum_02'], ['Preto', 'preto', '#a3a398', 'peplum_08', 'peplum_08'],
    ['Cáqui', 'terra', '#d3b88c', 'peplum_13', 'peplum_13'], ['Bege', 'terra', '#ead3a6', 'peplum_01', 'peplum_01'],
    ['Off-white', 'claro', '#f3eed6', 'peplum_07', 'peplum_07']] },
  { id: 'floral', nome: 'Vestido floral com busto estruturado', cat: 'vestidos', v: [
    ['Floral azul', 'azul', '#a9c4ea', 'floral_07', 'floral_08'], ['Floral vermelho', 'vermelho', '#e7a095', 'floral_03', 'floral_04'],
    ['Floral amarelo', 'amarelo', '#f3d776', 'floral_01', 'floral_02'], ['Floral verde', 'verde', '#a3cfae', 'floral_05', 'floral_06']] },
  { id: 'aladim', nome: 'Macacão suplex Aladim', cat: 'macacoes', preco: 199.9, tam: ['P', 'M', 'G'], obs: 'Suplex, muito confortável.', v: [
    ['Vermelho', 'vermelho', '#ee7f76', 'aladim_04', 'aladim_05'], ['Marrom', 'terra', '#b08a6c', 'aladim_01', 'aladim_02'],
    ['Preto', 'preto', '#b9b9ae', 'aladim_06', 'aladim_07'], ['Bege', 'terra', '#e6cf9d', 'aladim_08', 'aladim_09'],
    ['Verde', 'verde', '#93a57e', 'aladim_10', 'aladim_11'], ['Marinho', 'azul', '#8b9cc0', 'aladim_12', 'aladim_13']] },
  { id: 'pankou', nome: 'Macacão com pankou e botões', cat: 'macacoes', tam: ['P', 'M', 'G'], v: [
    ['Rosa', 'rosa', '#f5c6c4', 'pankou_09', 'pankou_10'], ['Azul', 'azul', '#b9d0e6', 'pankou_11', 'pankou_12'],
    ['Vermelho', 'vermelho', '#ec7a74', 'pankou_03', 'pankou_04'], ['Bege', 'terra', '#e5cda2', 'pankou_01', 'pankou_02'],
    ['Off-white', 'claro', '#ece6d2', 'pankou_05', 'pankou_06'], ['Preto', 'preto', '#b5b5aa', 'pankou_07', 'pankou_08']] },
  { id: 'princesa', nome: 'Vestido mídi busto princesa', cat: 'vestidos', v: [
    ['Verde', 'verde', '#86c79c', 'princesa_01', 'princesa_02'], ['Coral', 'rosa', '#f7b3a6', 'princesa_09', 'princesa_10'],
    ['Amarelo', 'amarelo', '#f1e08c', 'princesa_11', 'princesa_12'], ['Azul', 'azul', '#b4c8dd', 'princesa_07', 'princesa_08'],
    ['Vermelho', 'vermelho', '#ec7a74', 'princesa_05', 'princesa_06'], ['Off-white', 'claro', '#eee7d3', 'princesa_03', 'princesa_04']] },
  { id: 'corset', nome: 'Corset de alfaiataria peplum', cat: 'blusas', preco: 139.9, tam: ['P', 'M', 'G'], obs: 'Fechamento de zíper nas costas.', v: [
    ['Rosa', 'rosa', '#f6c9c6', 'corset_07', 'corset_08'], ['Vermelho', 'vermelho', '#ee7f76', 'corset_03', 'corset_04'],
    ['Azul', 'azul', '#b7d0ea', 'corset_05', 'corset_06'], ['Off-white', 'claro', '#efe9d6', 'corset_01', 'corset_02'],
    ['Bege', 'terra', '#e8d2a9', 'corset_11', 'corset_12'], ['Preto', 'preto', '#b5b5aa', 'corset_09', 'corset_10']] },
  { id: 'camadas', nome: 'Vestido longo em tricô camadas', cat: 'vestidos', v: [
    ['Amarelo', 'amarelo', '#f5de7f', 'camadas_07', 'camadas_08'], ['Azul', 'azul', '#9cc6ea', 'camadas_01', 'camadas_02'],
    ['Off-white', 'claro', '#ede6cf', 'camadas_03', 'camadas_04'], ['Preto', 'preto', '#b5b5aa', 'camadas_05', 'camadas_06']] },
  { id: 'alfaiataria', nome: 'Conjunto de alfaiataria', cat: 'conjuntos', tam: ['P', 'M', 'G'], obs: 'Calça de cintura alta e colete transpassado.', v: [
    ['Vermelho', 'vermelho', '#f08a80', 'conj_05', 'conj_03']] },
  { id: 'transpassado', nome: 'Macacão transpassado', cat: 'macacoes', obs: 'Versátil, para usar em várias ocasiões.', v: [
    ['Amarelo', 'amarelo', '#f8dd7c', 'transp_03', 'transp_05'], ['Vermelho', 'vermelho', '#ee7f76', 'transp_06', 'transp_07'],
    ['Marinho', 'azul', '#93a3c6', 'transp_08', 'transp_09']] },
  { id: 'bufante', nome: 'Vestido mídi de tule com manga bufante', cat: 'vestidos', obs: 'Não amassa, não precisa passar e não faz volume.', v: [
    ['Azul', 'azul', '#8fb0d6', 'bufante_01', 'bufante_02'], ['Vinho', 'vermelho', '#cf8088', 'bufante_05', 'bufante_06'],
    ['Verde', 'verde', '#93ab8c', 'bufante_07', 'bufante_08'], ['Preto', 'preto', '#b5b5aa', 'bufante_03', 'bufante_04']] },
  { id: 'linho', nome: 'Vestido longo em linho', cat: 'vestidos', obs: 'Busto reto e alça fina regulável.', v: [
    ['Estampa laranja', 'laranja', '#f3b369', 'linho_03', 'linho_10'], ['Estampa rosa', 'rosa', '#f2a3b1', 'linho_01', 'linho_02'],
    ['Estampa tropical', 'preto', '#f0b7a2', 'linho_05', 'linho_06'], ['Estampa azul', 'azul', '#b5dcdf', 'linho_07', 'linho_08']] },
  { id: 'friso', nome: 'Conjunto short tricô com friso bicolor', cat: 'conjuntos', v: [
    ['Verde', 'verde', '#b3c08a', 'friso_01', 'friso_02']] },
  { id: 'longuete', nome: 'Vestido longuete com amarração no decote', cat: 'vestidos', v: [
    ['Vermelho', 'vermelho', '#ee7f76', 'longuete_02', 'longuete_02'], ['Amarelo', 'amarelo', '#f3dc93', 'longuete_01', 'longuete_01'],
    ['Verde-sálvia', 'verde', '#aebfae', 'longuete_05', 'longuete_05'], ['Off-white', 'claro', '#eee7d3', 'longuete_04', 'longuete_04'],
    ['Preto', 'preto', '#b5b5aa', 'longuete_03', 'longuete_03']] },
  { id: 'drapeado', nome: 'Vestido mídi de tule drapeado', cat: 'vestidos', obs: 'Não amassa, não precisa passar e não faz volume.', v: [
    ['Vermelho', 'vermelho', '#ee7f86', 'tuledrap_01', 'tuledrap_02'], ['Vinho', 'vermelho', '#c98087', 'tuledrap_05', 'tuledrap_06'],
    ['Preto', 'preto', '#b5b5aa', 'tuledrap_03', 'tuledrap_04']] },
  { id: 'macaquinho', nome: 'Macaquinho com bojo estruturado', cat: 'macacoes', tam: ['P', 'M', 'G'], v: [
    ['Vermelho', 'vermelho', '#ee7f76', 'macaq_01', 'macaq_02'], ['Preto', 'preto', '#b5b5aa', 'macaq_03', 'macaq_04']] },
  { id: 'lurex', nome: 'Vestido mídi de tricô com lurex', cat: 'vestidos', obs: 'Detalhe tramado de lurex.', v: [
    ['Caramelo', 'terra', '#d9a566', 'lurex_01', 'lurex_03'], ['Marinho', 'azul', '#93a3c6', 'lurex_04', 'lurex_06'],
    ['Off-white', 'claro', '#ede6cf', 'lurex_07', 'lurex_09']] },
  { id: 'natal', nome: 'Vestido mídi verde', cat: 'vestidos', v: [
    ['Verde', 'verde', '#8fc3bb', 'natalmidi_02', 'natalmidi_01']] },

  /* peças com a foto original da loja, sem recorte; larga: ocupa duas colunas */
  { id: 'crepe-princesa', nome: 'Blusa de crepe princesa', cat: 'blusas', preco: 79.9, foto: 'natal_01', larga: 1, g: ['claro', 'rosa', 'azul', 'vermelho', 'terra', 'preto'] },
  { id: 'suplex-larga', nome: 'Blusa suplex alça larga', cat: 'blusas', preco: 59.9, foto: 'natal_09', g: ['vermelho'] },
  { id: 'polo', nome: 'Blusa polo em tricô listrada', cat: 'blusas', preco: 99.9, foto: 'natal_05', larga: 1, g: ['preto', 'terra', 'amarelo'] },
  { id: 'poa-larga', nome: 'Blusa suplex poá alça larga', cat: 'blusas', preco: 69.9, foto: 'natal_15', g: ['preto'] },
  { id: 'tulipa', nome: 'Blusa de crepe manga tulipa', cat: 'blusas', preco: 79.9, foto: 'natal_13', larga: 1, g: ['preto', 'rosa', 'amarelo'] },
  { id: 'poa-babados', nome: 'Blusa de crepe transpassada poá com babados', cat: 'blusas', preco: 99.9, foto: 'natal_18', g: ['claro', 'preto'] },
  { id: 'gola-v', nome: 'T-shirt gola V', cat: 'blusas', preco: 49.9, foto: 'natal_04', larga: 1, g: ['claro', 'rosa', 'laranja', 'vermelho', 'azul', 'terra', 'preto'] },
  { id: 'pedraria', nome: 'Blusa de crepe poá com pedraria no decote', cat: 'blusas', preco: 69.9, foto: 'natal_19', g: ['amarelo', 'preto', 'claro', 'vermelho', 'azul'] },
  { id: 'drapeado-lateral', nome: 'Blusa suplex com drapeado lateral', cat: 'blusas', preco: 69.9, foto: 'natal_08', larga: 1, g: ['preto', 'rosa', 'azul', 'amarelo', 'claro', 'vermelho'] },
  { id: 'alca-larga', nome: 'Blusa alça larga suplex', cat: 'blusas', preco: 69.9, foto: 'natal_07', g: ['vermelho'] },
  { id: 'gola-careca', nome: 'T-shirt gola careca', cat: 'blusas', preco: 49.9, foto: 'natal_03', larga: 1, g: ['claro', 'terra', 'laranja', 'vermelho', 'verde', 'azul', 'preto'] },
  { id: 'mullet', nome: 'T-shirt mullet lisa', cat: 'blusas', preco: 59.9, foto: 'natal_16', larga: 1, g: ['terra', 'azul', 'preto'] },
  { id: 'muscle', nome: 'Blusa muscle em suplex com pala', cat: 'blusas', preco: 69.9, foto: 'natal_14', larga: 1, g: ['preto', 'rosa', 'azul', 'amarelo', 'claro', 'vermelho'] },
  { id: 'tulipa-poa', nome: 'Blusa de crepe tulipa poá', cat: 'blusas', preco: 79.9, foto: 'natal_11', larga: 1, g: ['preto', 'terra', 'claro'] },
  { id: 'viscolinho', nome: 'Blusa de viscolinho com tira no decote', cat: 'blusas', preco: 79.9, foto: 'natal_02', larga: 1, g: ['verde', 'amarelo', 'claro'] }
];

/* Avaliações públicas do Google, copiadas como foram escritas. */
window.AVALIACOES = [
  ['Loja sempre atualizada. Fazem entrega. Preço excelente. Além do que a Fabi é muito gentil.', 'Mariel Cadena', 5, 'maio de 2019'],
  ['Preços acessíveis e muitas novidades. Ótimo atendimento.', 'Ma de Betânia Queiroz', 5, 'outubro de 2023'],
  ['Excelente atendimento. Blusas, calças, vestidos, shorts lindos.', 'Grasiela Waked', 5, 'outubro de 2021'],
  ['Otima loja, com bons produtos e preço em conta.', 'Bruno Melo', 5, 'agosto de 2023'],
  ['Excelente atendimento e peças mt bonitas', 'tatiane gomes', 5, 'março de 2022'],
  ['Ofertas, novidades, atendimento personalizado', 'monica maria campos marinho', 5, 'dezembro de 2018'],
  ['Diversidade de opções, bom atendimento', 'Avelino Freire', 4, 'junho de 2019'],
  ['Tem tudo que você procura', 'José Casado de Lima júnior', 5, 'setembro de 2019']
];
