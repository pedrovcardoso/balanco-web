import { MG_MAPA_CONTORNO, MG_MAPA_REGIOES, MG_MAPA_VIEWBOX } from './mgMapaLoading.js';

// Paths pré-calculados (regiões intermediárias do IBGE) por scripts/gerar-mapas-regioes.mjs:
// o mapa aparece junto com o loading, sem baixar nada.
export default function LoadingMap() {
  return (
    <div className="mg-real-map" aria-label="Animação do Mapa de Minas Gerais">
      <div className="mg-map-scan" />
      <div className="mg-map-pin a" title="Finanças Públicas">
        <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
          <path d="m6 16.5l-3 2.94V11h3m5 3.66l-1.57-1.34L8 14.64V7h3m5 6l-3 3V3h3m2.81 9.81L17 11h5v5l-1.79-1.79L13 21.36l-3.47-3.02L5.75 22H3l6.47-6.34L13 18.64" />
        </svg>
      </div>
      <div className="mg-map-pin b" title="Cidadãos">
        <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
          <path d="M12 5.5A3.5 3.5 0 0 1 15.5 9a3.5 3.5 0 0 1-3.5 3.5A3.5 3.5 0 0 1 8.5 9A3.5 3.5 0 0 1 12 5.5M5 8c.56 0 1.08.15 1.53.42c-.15 1.43.27 2.85 1.13 3.96C7.16 13.34 6.16 14 5 14a3 3 0 0 1-3-3a3 3 0 0 1 3-3m14 0a3 3 0 0 1 3 3a3 3 0 0 1-3 3c-1.16 0-2.16-.66-2.66-1.62a5.54 5.54 0 0 0 1.13-3.96c.45-.27.97-.42 1.53-.42M5.5 18.25c0-2.07 2.91-3.75 6.5-3.75s6.5 1.68 6.5 3.75V20h-13zM0 20v-1.5c0-1.39 1.89-2.56 4.45-2.9c-.59.68-.95 1.62-.95 2.65V20zm24 0h-3.5v-1.75c0-1.03-.36-1.97-.95-2.65c2.56.34 4.45 1.51 4.45 2.9z" />
        </svg>
      </div>
      <svg viewBox={MG_MAPA_VIEWBOX} role="img" aria-label="Mapa de Minas Gerais">
        {MG_MAPA_REGIOES.map((d) => (
          <path key={d.slice(0, 24)} className="mg-map-feature" d={d} />
        ))}
        {/* pathLength fixo: o traçado animado (stroke-dasharray 720) independe do tamanho real do contorno */}
        <path className="mg-map-outline" d={MG_MAPA_CONTORNO} pathLength="720" />
      </svg>
    </div>
  );
}
