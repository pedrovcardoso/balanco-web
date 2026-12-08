import { Icon } from '@iconify/react';

// Moldura comum dos treinos: enunciado + área do mini jogo + retorno.
export function TreinoMoldura({ enunciado, children, retorno }) {
  return (
    <div className="grid gap-3">
      <p className="m-0 text-sm font-black leading-snug text-[#5d2b0a]">{enunciado}</p>
      {children}
      <TreinoRetorno retorno={retorno} />
    </div>
  );
}

/**
 * Retorno do treino, sempre com ícone + texto (nunca só cor) e anunciado ao leitor de tela.
 * `retorno`: { tipo: 'certo' | 'erro' | 'info', texto } ou null.
 */
export function TreinoRetorno({ retorno }) {
  const estilos = {
    certo: { classe: 'border-[#0f7a55]/40 bg-[#e3f5ea] text-[#0b4f37]', icone: 'fa6-solid:circle-check' },
    erro: { classe: 'border-[#9e1f28]/35 bg-[#fde8e6] text-[#7a1620]', icone: 'fa6-solid:circle-xmark' },
    info: { classe: 'border-[#5d2b0a]/15 bg-white/70 text-[#5d2b0a]', icone: 'fa6-solid:circle-info' },
  };
  const estilo = retorno ? estilos[retorno.tipo] ?? estilos.info : null;

  return (
    // A região existe sempre (vazia no início) para o leitor de tela anunciar as mudanças.
    <div role="status" aria-live="polite" className="min-h-[2.75rem]">
      {retorno && (
        <p className={`tutorial-pop m-0 flex items-start gap-2 rounded-2xl border px-3 py-2.5 text-sm font-black leading-snug ${estilo.classe}`}>
          <Icon icon={estilo.icone} className="mt-0.5 shrink-0 text-base" aria-hidden="true" />
          <span>{retorno.texto}</span>
        </p>
      )}
    </div>
  );
}

// Botão "Treinar de novo", que aparece depois do acerto.
export function BotaoRepetir({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-h-11 items-center gap-2 justify-self-start rounded-2xl border border-[#5d2b0a]/20 bg-white/70 px-3.5 text-sm font-black text-[#6b3a1f] transition hover:bg-white"
    >
      <Icon icon="fa6-solid:rotate-right" aria-hidden="true" /> Treinar de novo
    </button>
  );
}
