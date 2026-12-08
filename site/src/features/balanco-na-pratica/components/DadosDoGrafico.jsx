/**
 * Os dados de um gráfico em texto. Fica oculto na tela (o leitor de tela lê) e aparece no
 * modo leitura, onde os gráficos somem. É uma lista de frases, não uma tabela, porque cabe
 * no celular sem quebrar palavras ao meio.
 */
export default function DadosDoGrafico({ titulo, itens }) {
  return (
    <div className="leitura-mostrar">
      <p>{titulo}</p>
      <ul>
        {itens.map(({ nome, texto }, i) => (
          <li key={`${nome}-${i}`}><strong>{nome}:</strong> {texto}</li>
        ))}
      </ul>
    </div>
  );
}
