import * as echarts from 'echarts/core';
import regioesGeoJsonUrl from '@assets/json/mg-regioes-intermediarias.json?url';

export const MAP_NAME = 'mg-regioes-intermediarias';

// Cache antigo, de quando o navegador dissolvia a malha municipal (vários MB no localStorage).
const CACHE_LEGADO = 'mg_regioes_geojson_cache';

let geoJsonPromise = null;

/**
 * Carrega o GeoJSON das Regiões Geográficas Intermediárias de Minas e registra no ECharts.
 *
 * O arquivo já vem dissolvido e simplificado (~120 KB, ~30 KB com gzip), gerado por
 * `scripts/gerar-mapas-regioes.mjs`. A requisição é feita uma vez por sessão e reaproveitada.
 * O parâmetro `municipios` é aceito só por compatibilidade com quem já chama assim.
 */
// eslint-disable-next-line no-unused-vars
export function loadAndRegisterRegionsMap(municipios = []) {
  if (!geoJsonPromise) {
    try {
      localStorage.removeItem(CACHE_LEGADO);
    } catch {
      // localStorage indisponível (modo privado etc.): nada a limpar.
    }

    geoJsonPromise = fetch(regioesGeoJsonUrl, { headers: { Accept: 'application/json' } })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`O mapa das regiões retornou HTTP ${response.status}.`);
        }
        return response.json();
      })
      .then((geoJson) => {
        echarts.registerMap(MAP_NAME, geoJson);
        return geoJson;
      })
      .catch((err) => {
        geoJsonPromise = null;
        throw err;
      });
  }
  return geoJsonPromise;
}
