import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from '@iconify/react';

const ABAS = [
  { id: 'toque', rotulo: 'Toque e mouse', icone: 'fa6-solid:hand-pointer' },
  { id: 'teclado', rotulo: 'Teclado', icone: 'fa6-solid:keyboard' },
  { id: 'leitor', rotulo: 'Leitor de tela', icone: 'fa6-solid:ear-listen' },
];

// Lembretes que valem para todos os jogos, mostrados embaixo de cada aba.
const GERAIS = {
  toque: 'Nada exige arrastar: todo comando também é um toque simples, então dá para jogar com acionador ou varredura.',
  teclado: 'Atalhos do site continuam valendo: Alt + 2 abre o painel de acessibilidade e Alt + 3 abre o VLibras.',
  leitor: 'Nenhuma informação depende só de cor ou de som: acertos, erros e avisos são escritos e anunciados.',
};

function Tecla({ rotulo, acesa }) {
  return (
    <kbd
      className={`inline-flex min-h-8 min-w-8 items-center justify-center rounded-lg border-b-[3px] px-2 font-sans text-xs font-black transition-all duration-100 ${
        acesa
          ? 'translate-y-0.5 border-[#b57a00] bg-[#f5a800] text-white shadow-[0_0_0_4px_rgba(245,168,0,.3)]'
          : 'border-[#5d2b0a]/25 bg-white text-[#5d2b0a] shadow-sm'
      }`}
    >
      {rotulo}
    </kbd>
  );
}

export default function TutorialControles({ tutorial }) {
  const [aba, setAba] = useState('toque');
  const [acesas, setAcesas] = useState(() => new Set());
  const [ultimaAcao, setUltimaAcao] = useState('');
  const abasRef = useRef([]);
  const base = useId();

  // Testador: enquanto a aba Teclado está aberta, a tecla apertada acende na lista.
  useEffect(() => {
    if (aba !== 'teclado') return undefined;
    const timers = new Map();
    function aoTeclar(event) {
      const linha = tutorial.controles.teclado.find((item) => item.teclas.some((t) => t.codigos.includes(event.key)));
      if (!linha) return;
      const tecla = linha.teclas.find((t) => t.codigos.includes(event.key));
      const chave = `${tecla.rotulo}`;
      setAcesas((atual) => new Set(atual).add(chave));
      setUltimaAcao(`${tecla.rotulo}: ${linha.acao}`);
      window.clearTimeout(timers.get(chave));
      timers.set(chave, window.setTimeout(() => {
        setAcesas((atual) => { const proximo = new Set(atual); proximo.delete(chave); return proximo; });
      }, 450));
    }
    window.addEventListener('keydown', aoTeclar);
    return () => {
      window.removeEventListener('keydown', aoTeclar);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [aba, tutorial]);

  // Tabs do WAI-ARIA: setas trocam de aba, Home/End vão para as pontas.
  function aoTeclarAba(event, indice) {
    const destino = { ArrowRight: indice + 1, ArrowLeft: indice - 1, Home: 0, End: ABAS.length - 1 }[event.key];
    if (destino == null) return;
    event.preventDefault();
    const alvo = (destino + ABAS.length) % ABAS.length;
    setAba(ABAS[alvo].id);
    abasRef.current[alvo]?.focus();
  }

  return (
    <div className="grid gap-3">
      <div role="tablist" aria-label="Formas de controle" className="grid grid-cols-3 gap-1 rounded-2xl bg-[#5d2b0a]/10 p-1">
        {ABAS.map((item, indice) => {
          const ativa = aba === item.id;
          return (
            <button
              key={item.id}
              ref={(elemento) => { abasRef.current[indice] = elemento; }}
              type="button"
              role="tab"
              id={`${base}-aba-${item.id}`}
              aria-selected={ativa}
              aria-controls={`${base}-painel-${item.id}`}
              tabIndex={ativa ? 0 : -1}
              onClick={() => setAba(item.id)}
              onKeyDown={(event) => aoTeclarAba(event, indice)}
              className={`flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-[0.72rem] font-black leading-tight transition sm:flex-row sm:gap-1.5 sm:text-xs ${
                ativa ? 'bg-white text-[#9e1f28] shadow-sm' : 'text-[#6b3a1f] hover:bg-white/50'
              }`}
            >
              <Icon icon={item.icone} className="text-base" aria-hidden="true" />
              {item.rotulo}
            </button>
          );
        })}
      </div>

      {ABAS.map((item) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`${base}-painel-${item.id}`}
          aria-labelledby={`${base}-aba-${item.id}`}
          hidden={aba !== item.id}
          className="tutorial-pop grid gap-2"
        >
          {item.id === 'teclado' ? (
            <>
              <p className="m-0 flex items-center gap-2 rounded-2xl bg-[#fff2a8]/70 px-3 py-2 text-xs font-black text-[#5d2b0a]">
                <Icon icon="fa6-solid:wand-magic-sparkles" className="text-[#b57a00]" aria-hidden="true" />
                Experimente: aperte as teclas e veja elas acenderem.
              </p>
              <ul className="m-0 grid list-none gap-1.5 p-0">
                {tutorial.controles.teclado.map((linha) => (
                  <li key={linha.acao} className="grid grid-cols-[minmax(0,auto)_1fr] items-center gap-2.5 rounded-2xl bg-white/65 px-3 py-2">
                    <span className="flex flex-wrap gap-1">
                      {linha.teclas.map((tecla) => <Tecla key={tecla.rotulo} rotulo={tecla.rotulo} acesa={acesas.has(tecla.rotulo)} />)}
                    </span>
                    <span className="text-xs font-black leading-snug text-[#5d2b0a]">{linha.acao}</span>
                  </li>
                ))}
              </ul>
              <p className="sr-only" aria-live="polite">{ultimaAcao}</p>
            </>
          ) : (
            <ul className="m-0 grid list-none gap-1.5 p-0">
              {tutorial.controles[item.id].map((texto) => (
                <li key={texto} className="flex items-start gap-2 rounded-2xl bg-white/65 px-3 py-2 text-sm font-black leading-snug text-[#5d2b0a]">
                  <Icon icon={item.icone} className="mt-0.5 shrink-0 text-[#9e1f28]" aria-hidden="true" />
                  {texto}
                </li>
              ))}
            </ul>
          )}
          <p className="m-0 flex items-start gap-2 px-1 text-xs font-bold leading-snug text-[#6b3a1f]">
            <Icon icon="fa6-solid:universal-access" className="mt-0.5 shrink-0" aria-hidden="true" />
            {GERAIS[item.id]}
          </p>
        </div>
      ))}
    </div>
  );
}
