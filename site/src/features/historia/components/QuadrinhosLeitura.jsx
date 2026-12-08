/**
 * História em quadrinhos no modo leitura: as páginas em sequência, cada uma com a
 * imagem (que mostra o acontecimento) seguida das falas em texto. Substitui o livro
 * de folhear, cujo posicionamento absoluto não funciona em texto corrido.
 */
export default function QuadrinhosLeitura({ pages, claimed, resgatando, onConcluir }) {
  return (
    <div className="quadrinhos-leitura">
      {pages.map((page) => {
        const regions = [...(page.regions || [])].sort(
          (a, b) => Number(a.order || 0) - Number(b.order || 0),
        );

        return (
          <section key={page.page} aria-labelledby={`quadrinho-pagina-${page.page}`}>
            <h3 id={`quadrinho-pagina-${page.page}`}>Página {page.page}</h3>
            <img
              data-leitura-imagem
              src={page.resolvedImage}
              alt={page.alt || `Página ${page.page} da história em quadrinhos`}
              loading="lazy"
              decoding="async"
            />
            {regions.length > 0 && (
              <ol>
                {regions.map((region, index) => (
                  <li key={`${page.page}-${region.order || index}`}>
                    {region.character ? <strong>{region.character}: </strong> : null}
                    {region.text}
                  </li>
                ))}
              </ol>
            )}
          </section>
        );
      })}

      <button type="button" onClick={onConcluir} disabled={resgatando}>
        {resgatando ? 'Resgatando...' : claimed ? 'Ler de novo' : 'Concluí a leitura: resgatar medalha'}
      </button>
    </div>
  );
}
