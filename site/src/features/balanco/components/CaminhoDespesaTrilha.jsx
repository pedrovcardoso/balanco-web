import React from 'react';
import { Icon } from '@iconify/react';

export default function CaminhoDespesaTrilha() {
  return (
    <article
      className="my-6 max-w-[900px] mx-auto rounded-3xl border-2 border-[#d8e5df] bg-white/95 p-4 sm:p-6 shadow-[5px_6px_0_#e8ddc5]"
      aria-label="Estágios da despesa pública"
    >
      {/* Cabeçalho da Seção */}
      <div className="flex items-center gap-3 mb-3">
        <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800 text-xl shrink-0">
          <Icon icon="solar:routing-bold-duotone" />
        </div>
        <div>
          <h4 className="text-base sm:text-lg font-black text-[#173d2c] m-0 leading-tight">
            Os 3 Estágios da Despesa Pública
          </h4>
          <p className="text-xs text-stone-600 m-0 mt-0.5 leading-snug">
            Para garantir controle e transparência, toda despesa pública cumpre três etapas sucessivas:
          </p>
        </div>
      </div>

      {/* Trilha dos 3 Estágios Lado a Lado */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mt-4">
        {/* PASSO 1: EMPENHO */}
        <div className="flex flex-col rounded-2xl border-2 border-emerald-200 bg-[#f7fcf9] p-3.5 sm:p-4 shadow-2xs">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-700 text-white text-[11px] font-black uppercase tracking-wider">
              1 · Empenho
            </span>
            <Icon icon="solar:lock-keyhole-bold-duotone" className="text-emerald-700 text-lg" />
          </div>

          <strong className="text-xs sm:text-sm font-black text-stone-900 mb-1.5 block leading-tight">
            Reserva do Orçamento
          </strong>

          {/* Conceito Técnico em Linguagem Simples */}
          <p className="text-xs text-stone-700 leading-relaxed mb-3">
            É a reserva formal do recurso público. A autoridade competente emite a <strong>Nota de Empenho</strong>, bloqueando o valor no orçamento para garantir que ele seja usado exclusivamente para pagar aquele serviço ou compra.
          </p>

          {/* Analogia Cotidiana */}
          <div className="rounded-xl bg-amber-50/90 border border-amber-200/90 p-2.5 text-stone-800 text-xs leading-relaxed mt-auto">
            <span className="font-bold text-amber-900 block mb-0.5 flex items-center gap-1 text-[11px]">
              <Icon icon="solar:home-bold-duotone" />
              No dia a dia:
            </span>
            Ao contratar uma reforma, você separa o dinheiro na caixinha antes do início: aquele valor já tem destino certo.
          </div>
        </div>

        {/* PASSO 2: LIQUIDAÇÃO */}
        <div className="flex flex-col rounded-2xl border-2 border-sky-200 bg-[#f4faff] p-3.5 sm:p-4 shadow-2xs">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-sky-700 text-white text-[11px] font-black uppercase tracking-wider">
              2 · Liquidação
            </span>
            <Icon icon="solar:clipboard-check-bold-duotone" className="text-sky-700 text-lg" />
          </div>

          <strong className="text-xs sm:text-sm font-black text-stone-900 mb-1.5 block leading-tight">
            Conferência da Entrega
          </strong>

          {/* Conceito Técnico em Linguagem Simples */}
          <p className="text-xs text-stone-700 leading-relaxed mb-3">
            É a comprovação de que o fornecedor cumpriu o contrato. O fiscal público vistoria a obra concluída ou os bens recebidos e assina o <strong>atesto na Nota Fiscal</strong>, reconhecendo formalmente o direito do credor a receber.
          </p>

          {/* Analogia Cotidiana */}
          <div className="rounded-xl bg-amber-50/90 border border-amber-200/90 p-2.5 text-stone-800 text-xs leading-relaxed mt-auto">
            <span className="font-bold text-amber-900 block mb-0.5 flex items-center gap-1 text-[11px]">
              <Icon icon="solar:box-bold-duotone" />
              Na entrega:
            </span>
            Quando a encomenda chega em casa, você confere o pacote e vê se tudo veio certo antes de aprovar o recebimento.
          </div>
        </div>

        {/* PASSO 3: PAGAMENTO */}
        <div className="flex flex-col rounded-2xl border-2 border-amber-300 bg-[#fffdf5] p-3.5 sm:p-4 shadow-2xs">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-600 text-white text-[11px] font-black uppercase tracking-wider">
              3 · Pagamento
            </span>
            <Icon icon="solar:card-send-bold-duotone" className="text-amber-700 text-lg" />
          </div>

          <strong className="text-xs sm:text-sm font-black text-stone-900 mb-1.5 block leading-tight">
            Quitação Financeira
          </strong>

          {/* Conceito Técnico em Linguagem Simples */}
          <p className="text-xs text-stone-700 leading-relaxed mb-3">
            É a efetiva transferência dos recursos ao credor. Após a regular liquidação, a Secretaria de Fazenda emite a <strong>ordem bancária</strong> pela Conta Única do Tesouro, extinguindo a dívida pública assumida.
          </p>

          {/* Analogia Cotidiana */}
          <div className="rounded-xl bg-amber-50/90 border border-amber-200/90 p-2.5 text-stone-800 text-xs leading-relaxed mt-auto">
            <span className="font-bold text-amber-900 block mb-0.5 flex items-center gap-1 text-[11px]">
              <Icon icon="solar:card-send-bold-duotone" />
              Na quitação:
            </span>
            Com o serviço conferido e aprovado, você faz o Pix e quita a conta: o compromisso está 100% cumprido.
          </div>
        </div>
      </div>
    </article>
  );
}
