// O plugin do VLibras desenha o botão flutuante (a mãozinha azul) dentro de um shadow DOM em
// #vlibras-access-wrapper. O [vw-access-button] do nosso HTML é só o ponto de montagem e
// não abre nada ao ser clicado.
function botaoDoVLibras() {
  return document.getElementById('vlibras-access-wrapper')?.shadowRoot?.querySelector('#vlibras-button') ?? null;
}

export function vlibrasCarregado() {
  return Boolean(botaoDoVLibras());
}

/** Abre o tradutor de Libras. Devolve false se o plugin ainda não carregou. */
export function abrirVLibras() {
  const botao = botaoDoVLibras();
  if (!botao) return false;
  botao.click();
  return true;
}
