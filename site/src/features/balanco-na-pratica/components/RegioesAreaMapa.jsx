import { useEffect, useMemo, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts/core';
import { MapChart } from 'echarts/charts';
import { TooltipComponent, VisualMapComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';
import { loadAndRegisterRegionsMap, MAP_NAME } from '../services/mapService.js';
import { getMunicipios } from '../services/dadosService.js';
import { Loading } from '../../../shared/components/loading/index.js';

echarts.use([MapChart, TooltipComponent, VisualMapComponent, CanvasRenderer]);

function normalizarRegiao(valor) {
  return String(valor ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/regiao (geografica )?intermediaria de/gi, '')
    .trim()
    .toLowerCase();
}

/**
 * Mapa das regiões intermediárias pintado pela métrica escolhida (total ou per capita).
 * `regioes`: [{ regiao, valor }]; `formatar` formata o valor. Tocar numa região a seleciona.
 */
export default function RegioesAreaMapa({ regioes, cor, escuro, fundo, selecionada, onSelecionar, formatar }) {
  const [pronto, setPronto] = useState(Boolean(echarts.getMap(MAP_NAME)));

  useEffect(() => {
    if (pronto) return undefined;
    let ativo = true;
    getMunicipios()
      .then((municipios) => loadAndRegisterRegionsMap(municipios))
      .then(() => ativo && setPronto(true))
      .catch((err) => console.warn('Mapa de regiões indisponível:', err));
    return () => { ativo = false; };
  }, [pronto]);

  const option = useMemo(() => {
    if (!pronto) return null;
    const porNome = new Map(regioes.map((r) => [normalizarRegiao(r.regiao), r]));
    const nomes = echarts.getMap(MAP_NAME)?.geoJSON?.features?.map((f) => f.properties?.name) ?? [];
    const alvo = normalizarRegiao(selecionada);
    const linhas = nomes.map((nome) => ({ nome, linha: porNome.get(normalizarRegiao(nome)) }));
    const maximo = Math.max(...linhas.map(({ linha }) => linha?.valor ?? 0), 1);
    const data = linhas.map(({ nome, linha }) => {
      const valor = linha?.valor ?? 0;
      const ativa = Boolean(alvo) && normalizarRegiao(nome) === alvo;
      return {
        name: nome,
        value: valor,
        rotulo: linha?.regiao ?? nome.replace(/Região (Geográfica )?Intermediária de /i, ''),
        itemStyle: ativa ? { borderColor: '#0f172a', borderWidth: 3 } : undefined,
        // Ao passar o mouse a região mantém a cor dos dados e ganha só um contorno.
        emphasis: { itemStyle: { areaColor: echarts.color.lerp(valor / maximo, [fundo, cor]) } },
      };
    });

    return {
      animationDuration: 300,
      tooltip: {
        trigger: 'item',
        confine: true,
        backgroundColor: '#0f172a',
        borderWidth: 0,
        padding: [6, 10],
        textStyle: { color: '#fff', fontSize: 12 },
        formatter: ({ data: d }) => (d ? `<b>${d.rotulo}</b><br/>${formatar(d.value)}` : ''),
      },
      visualMap: { show: false, min: 0, max: maximo, inRange: { color: [fundo, cor] } },
      series: [{
        type: 'map',
        map: MAP_NAME,
        roam: false,
        selectedMode: false,
        aspectScale: 0.88,
        layoutCenter: ['50%', '50%'],
        layoutSize: '96%',
        label: { show: false },
        itemStyle: { borderColor: '#ffffff', borderWidth: 1 },
        emphasis: {
          label: { show: false },
          itemStyle: { borderColor: escuro, borderWidth: 2.5, shadowBlur: 6, shadowColor: 'rgba(15,23,42,.35)' },
        },
        data,
      }],
    };
  }, [pronto, regioes, cor, escuro, fundo, selecionada, formatar]);

  if (!option) {
    return <Loading fullScreen={false} progress={60} message="Desenhando as regiões de Minas no mapa..." />;
  }

  return (
    <div aria-hidden="true">
      <ReactECharts
        option={option}
        notMerge
        style={{ width: '100%', aspectRatio: '4 / 3.4', height: 'auto' }}
        onEvents={{ click: ({ data: d }) => d?.rotulo && onSelecionar(d.rotulo) }}
      />
      <div className="mt-1 flex items-center justify-center gap-2 text-[11px] font-semibold text-slate-600">
        <span>Menos</span>
        <span className="h-2 w-24 rounded-full" style={{ background: `linear-gradient(90deg, ${fundo}, ${cor})` }} />
        <span>Mais</span>
      </div>
    </div>
  );
}
