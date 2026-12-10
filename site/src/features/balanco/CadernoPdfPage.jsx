import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CadernoImpressao from './components/CadernoImpressao.jsx';
import './balanco.css';
import './cadernos.css';

// Rota interna, só no servidor de desenvolvimento: é a página que scripts/gerar-pdfs.mjs abre
// para gerar os PDFs. Exemplo: /balanco/pdf?cadernos=chapter-1,chapter-2
// O script lê em que página cada seção caiu e devolve os números com window.__definirPaginas.
export default function CadernoPdfPage() {
  const [params] = useSearchParams();
  const bookIds = (params.get('cadernos') || 'chapter-1').split(',');
  const [paginas, setPaginas] = useState({});

  useEffect(() => {
    window.__definirPaginas = setPaginas;
    return () => delete window.__definirPaginas;
  }, []);

  return <CadernoImpressao bookIds={bookIds} paginas={paginas} />;
}
