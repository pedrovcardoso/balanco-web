import { useRef, useState } from 'react';
import { BotaoRepetir, TreinoMoldura } from './TreinoBase.jsx';

const N = 3;
const ORIGEM = [0, 0];
const DESTINO = [2, 2];
const COR = '#3b82f6';
const CONCEITO = 'ICMS';
const DEFINICAO = 'Imposto sobre a venda de mercadorias, a maior receita do Estado';
// Uma solução que cobre os 9 quadrados, desenhada sozinha no modo lista.
const SOLUCAO = [[0, 0], [1, 0], [2, 0], [2, 1], [1, 1], [0, 1], [0, 2], [1, 2], [2, 2]];

const igual = (a, b) => a[0] === b[0] && a[1] === b[1];
const vizinho = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) === 1;
const pontos = (caminho) => caminho.map(([c, r]) => `${c * 33.33 + 16.66},${r * 33.33 + 16.66}`).join(' ');

export default function TreinoFlow({ onConcluir }) {
  const [modo, setModo] = useState('tabuleiro');
  const [caminho, setCaminho] = useState([]);
  const [desenhando, setDesenhando] = useState(false);
  const [foco, setFoco] = useState(ORIGEM);
  const [escolhaLista, setEscolhaLista] = useState('');
  const [retorno, setRetorno] = useState(null);
  const [certo, setCerto] = useState(false);
  const tabuleiroRef = useRef(null);
  const arrastandoRef = useRef(false);

  function concluir(caminhoFinal) {
    if (caminhoFinal.length === N * N && igual(caminhoFinal.at(-1), DESTINO)) {
      setCerto(true);
      setDesenhando(false);
      setRetorno({ tipo: 'certo', texto: 'Ligou e cobriu todos os quadrados! No jogo são 4 conceitos num tabuleiro 5×5.' });
      onConcluir?.();
    } else if (igual(caminhoFinal.at(-1), DESTINO)) {
      setDesenhando(false);
      setRetorno({ tipo: 'erro', texto: `Chegou na letra, mas faltam ${N * N - caminhoFinal.length} quadrados. Comece de novo pelo ICMS e passe por todos.` });
    }
  }

  function comecar() {
    if (certo) return;
    setCaminho([ORIGEM]);
    setDesenhando(true);
    setRetorno({ tipo: 'info', texto: 'Caminho começado no ICMS. Agora vá quadrado por quadrado até a letra A.' });
  }

  function estender(ponto) {
    if (!desenhando || certo) return;
    const ultimo = caminho.at(-1);
    if (igual(ultimo, ponto)) return;
    const jaPassou = caminho.findIndex((p) => igual(p, ponto));
    // Voltar por cima do caminho apaga o trecho, como no jogo.
    if (jaPassou >= 0) { setCaminho(caminho.slice(0, jaPassou + 1)); return; }
    if (!vizinho(ultimo, ponto)) return;
    const proximo = [...caminho, ponto];
    setCaminho(proximo);
    concluir(proximo);
  }

  function ativar(ponto) {
    if (igual(ponto, ORIGEM)) comecar();
    else if (desenhando) estender(ponto);
    else setRetorno({ tipo: 'info', texto: 'Comece pelo quadrado azul do ICMS.' });
  }

  function aoTeclar(event, [c, r]) {
    const passo = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
    if (passo) {
      event.preventDefault();
      const proximo = [Math.max(0, Math.min(N - 1, c + passo[0])), Math.max(0, Math.min(N - 1, r + passo[1]))];
      setFoco(proximo);
      tabuleiroRef.current?.querySelector(`[data-celula="${proximo.join(':')}"]`)?.focus();
      estender(proximo);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      ativar([c, r]);
    } else if (event.key === 'Escape' && desenhando) {
      event.preventDefault();
      setCaminho([]);
      setDesenhando(false);
      setRetorno({ tipo: 'info', texto: 'Caminho cancelado.' });
    }
  }

  function pontoDoPonteiro(event) {
    const rect = tabuleiroRef.current.getBoundingClientRect();
    const c = Math.floor(((event.clientX - rect.left) / rect.width) * N);
    const r = Math.floor(((event.clientY - rect.top) / rect.height) * N);
    return c >= 0 && c < N && r >= 0 && r < N ? [c, r] : null;
  }

  function escolherNaLista(letra) {
    setEscolhaLista(letra);
    if (letra === 'A') {
      setCaminho(SOLUCAO);
      setCerto(true);
      setRetorno({ tipo: 'certo', texto: 'Certo! No modo lista, o caminho é desenhado sozinho quando você acerta a definição.' });
      onConcluir?.();
    } else if (letra) {
      setRetorno({ tipo: 'erro', texto: 'A letra B não é a definição de ICMS. Tente a outra.' });
    }
  }

  function reiniciar() {
    setCaminho([]);
    setDesenhando(false);
    setCerto(false);
    setEscolhaLista('');
    setRetorno(null);
  }

  return (
    <TreinoMoldura
      enunciado={modo === 'tabuleiro'
        ? 'Treino: arraste do ICMS até a letra A passando por todos os quadrados. No teclado: Enter no ICMS e depois as setas.'
        : 'Treino: escolha a letra da definição. Sem desenhar, ideal para leitor de tela e acionadores.'}
      retorno={retorno}
    >
      <div role="radiogroup" aria-label="Forma de ligar" className="grid grid-cols-2 gap-1 rounded-2xl bg-[#5d2b0a]/10 p-1">
        {[['tabuleiro', 'Desenhar no tabuleiro'], ['lista', 'Escolher numa lista']].map(([valor, rotulo]) => (
          <button
            key={valor}
            type="button"
            role="radio"
            aria-checked={modo === valor}
            onClick={() => { setModo(valor); reiniciar(); }}
            className={`min-h-10 rounded-xl px-2 text-xs font-black transition ${modo === valor ? 'bg-white text-[#5d2b0a] shadow-sm' : 'text-[#6b3a1f] hover:bg-white/50'}`}
          >
            {rotulo}
          </button>
        ))}
      </div>

      <p className="m-0 rounded-2xl bg-white/60 px-3 py-2 text-xs font-black leading-snug text-[#5d2b0a]">
        <span className="mr-1.5 inline-grid size-5 place-items-center rounded-md bg-[#fff7dc] align-middle">A</span>
        {DEFINICAO}
        <span className="mx-1.5 inline-grid size-5 place-items-center rounded-md bg-[#fff7dc] align-middle">B</span>
        Dinheiro que o Estado pega emprestado
      </p>

      <div className="grid items-center gap-3 sm:grid-cols-[minmax(0,180px)_1fr]">
        <div
          ref={tabuleiroRef}
          role="grid"
          aria-label="Tabuleiro de treino, 3 por 3"
          className="relative mx-auto aspect-square w-full max-w-[180px] touch-none select-none rounded-2xl border border-white/70 bg-[#fff7dc]/60 shadow-md"
          onPointerDown={(event) => {
            if (modo !== 'tabuleiro') return;
            const ponto = pontoDoPonteiro(event);
            if (ponto && igual(ponto, ORIGEM)) {
              arrastandoRef.current = true;
              event.currentTarget.setPointerCapture?.(event.pointerId);
              comecar();
            }
          }}
          onPointerMove={(event) => {
            if (!arrastandoRef.current) return;
            const ponto = pontoDoPonteiro(event);
            if (ponto) estender(ponto);
          }}
          onPointerUp={() => { arrastandoRef.current = false; }}
        >
          <svg className="pointer-events-none absolute inset-0 size-full" viewBox="0 0 100 100" aria-hidden="true">
            {caminho.length > 1 && (
              <>
                <polyline points={pontos(caminho)} fill="none" stroke="rgba(255,255,255,.9)" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
                <polyline className={certo && modo === 'lista' ? 'tutorial-desenhar' : ''} points={pontos(caminho)} fill="none" stroke={COR} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
              </>
            )}
          </svg>
          <div className="absolute inset-0 grid grid-rows-3">
            {Array.from({ length: N }, (_, r) => (
              <div key={r} role="row" className="grid grid-cols-3">
                {Array.from({ length: N }, (_, c) => {
                  const ponto = [c, r];
                  const origem = igual(ponto, ORIGEM);
                  const destino = igual(ponto, DESTINO);
                  const noCaminho = caminho.some((p) => igual(p, ponto));
                  const rotulo = origem ? `Conceito ${CONCEITO}` : destino ? 'Letra A' : noCaminho ? 'Quadrado no caminho' : 'Quadrado vazio';
                  return (
                    <div key={c} role="gridcell" className="relative border-b border-r border-[#5d2b0a]/10">
                      <button
                        type="button"
                        data-celula={`${c}:${r}`}
                        tabIndex={modo === 'tabuleiro' && igual(foco, ponto) ? 0 : -1}
                        disabled={modo !== 'tabuleiro'}
                        onClick={() => ativar(ponto)}
                        onKeyDown={(event) => aoTeclar(event, ponto)}
                        onFocus={() => setFoco(ponto)}
                        aria-label={`${rotulo}, linha ${r + 1}, coluna ${c + 1}`}
                        className="absolute inset-0 rounded-none bg-transparent focus:z-10 focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#f5a800]"
                      >
                        {(origem || destino) && (
                          <span
                            className={`absolute inset-[14%] grid place-items-center rounded-xl border-2 border-white text-[0.7rem] font-black shadow ${origem ? 'text-white' : 'text-[#5d2b0a]'}`}
                            style={{ background: origem || (destino && certo) ? COR : '#fff7dc', color: destino && certo ? '#fff' : undefined }}
                            aria-hidden="true"
                          >
                            {origem ? CONCEITO : 'A'}
                          </span>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {modo === 'lista' && (
          <label className="grid gap-1 text-sm font-black text-[#5d2b0a]">
            <span><span className="mr-1 inline-block size-3 rounded-full align-middle" style={{ background: COR }} aria-hidden="true" />{CONCEITO} se liga à definição:</span>
            <select
              value={escolhaLista}
              onChange={(event) => escolherNaLista(event.target.value)}
              disabled={certo}
              className="min-h-11 rounded-xl border-2 border-[#5d2b0a]/20 bg-white px-2 text-sm font-black text-[#5d2b0a]"
            >
              <option value="">Escolha uma letra</option>
              <option value="A">A: {DEFINICAO}</option>
              <option value="B">B: Dinheiro que o Estado pega emprestado</option>
            </select>
          </label>
        )}
      </div>

      {certo && <BotaoRepetir onClick={reiniciar} />}
    </TreinoMoldura>
  );
}
