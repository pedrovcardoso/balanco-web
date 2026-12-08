import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const SITE = 'Balanço Cidadão';
const TITULO_PRINCIPAL = '#main-content :is(h1, [aria-level="1"])';

/**
 * Avisa a troca de página num site de página única: o título da aba passa a ter o nome
 * da página e, depois de uma navegação, a tela volta ao topo e o foco vai para o título
 * principal. Assim o leitor de tela anuncia a nova página e o Tab recomeça do início do
 * conteúdo. No primeiro carregamento o foco não é movido.
 */
export default function RouteAnnouncer() {
  const { pathname } = useLocation();
  const primeiraVez = useRef(true);

  useEffect(() => {
    const navegou = !primeiraVez.current;
    primeiraVez.current = false;
    if (navegou) window.scrollTo(0, 0);

    let tentativas = 0;
    let espera;
    // Páginas que carregam dados mostram o título só depois do carregamento.
    const aplicar = () => {
      const titulo = document.querySelector(TITULO_PRINCIPAL);
      if (!titulo && tentativas++ < 50) {
        espera = setTimeout(aplicar, 100);
        return;
      }
      const nome = (titulo?.innerText || titulo?.textContent || '').trim().replace(/\s+/g, ' ');
      document.title = nome && pathname !== '/' ? `${nome} · ${SITE}` : SITE;
      if (!navegou) return;
      const alvo = titulo || document.getElementById('main-content');
      if (titulo && !titulo.hasAttribute('tabindex')) titulo.setAttribute('tabindex', '-1');
      alvo?.focus({ preventScroll: true });
    };
    aplicar();
    return () => clearTimeout(espera);
  }, [pathname]);

  return null;
}
