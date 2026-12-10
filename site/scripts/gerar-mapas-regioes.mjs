/**
 * Gera os mapas leves de Minas Gerais usados no site, a partir da malha municipal.
 *
 * Saídas:
 *  - src/assets/json/mg-regioes-intermediarias.json
 *      GeoJSON das 13 Regiões Geográficas Intermediárias, já dissolvido e simplificado.
 *      Usado pelos mapas do Balanço na Prática (antes o navegador baixava a malha
 *      municipal inteira, ~8,7 MB, e rodava o Turf dissolve a cada visita).
 *  - src/shared/components/loading/animations/mgMapaLoading.js
 *      Paths SVG prontos (regiões + contorno do estado) para a animação de loading do mapa,
 *      que assim desenha na hora, sem nenhuma requisição.
 *
 * Entrada: scripts/dados/geojs-31-mun.json (malha municipal, tbrugz/geodata-br / IBGE).
 * O vínculo município → região intermediária vem da API pública de localidades do IBGE.
 *
 * Uso (dentro de site/): node scripts/gerar-mapas-regioes.mjs
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { dissolve, simplify, truncate, union, featureCollection } from '@turf/turf';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ENTRADA = path.join(RAIZ, 'scripts/dados/geojs-31-mun.json');
const SAIDA_GEOJSON = path.join(RAIZ, 'src/assets/json/mg-regioes-intermediarias.json');
const SAIDA_LOADING = path.join(RAIZ, 'src/shared/components/loading/animations/mgMapaLoading.js');
const IBGE_URL = 'https://servicodados.ibge.gov.br/api/v1/localidades/estados/31/municipios';

// Grafias da API do IBGE que diferem do nome oficial.
const CORRECOES = { 'Juíz de Fora': 'Juiz de Fora' };

// ~0,006° ≈ 600 m: invisível na escala dos mapas do site.
const TOLERANCIA_MAPA = 0.006;
// A animação do loading tem 180 px de largura: dá para simplificar bem mais.
const TOLERANCIA_LOADING = 0.05;

async function main() {
  const malha = JSON.parse(await readFile(ENTRADA, 'utf8'));
  const resposta = await fetch(IBGE_URL);
  if (!resposta.ok) throw new Error(`IBGE respondeu HTTP ${resposta.status}`);
  const municipios = await resposta.json();

  const regiaoDoMunicipio = new Map(
    municipios.map((m) => {
      const intermediaria = m['regiao-imediata']['regiao-intermediaria'];
      return [String(m.id), { cod: String(intermediaria.id), nome: CORRECOES[intermediaria.nome] ?? intermediaria.nome }];
    }),
  );

  const semRegiao = [];
  const features = malha.features.flatMap((feature) => {
    const regiao = regiaoDoMunicipio.get(String(feature.properties.id));
    if (!regiao) {
      semRegiao.push(feature.properties.name);
      return [];
    }
    return [{ ...feature, properties: { regiaoCod: regiao.cod, regiao: regiao.nome } }];
  });
  if (semRegiao.length) throw new Error(`Municípios sem região no IBGE: ${semRegiao.join(', ')}`);

  const regioes = dissolve(featureCollection(features), { propertyName: 'regiao' });
  regioes.features = regioes.features
    .map((f) => ({
      type: 'Feature',
      properties: {
        name: `Região Geográfica Intermediária de ${f.properties.regiao}`,
        regiao: f.properties.regiao,
        regiaoCod: features.find((m) => m.properties.regiao === f.properties.regiao).properties.regiaoCod,
      },
      geometry: f.geometry,
    }))
    .sort((a, b) => a.properties.regiaoCod.localeCompare(b.properties.regiaoCod));

  if (regioes.features.length !== 13) {
    throw new Error(`Esperava 13 regiões intermediárias, vieram ${regioes.features.length}`);
  }

  const leve = truncate(simplify(regioes, { tolerance: TOLERANCIA_MAPA, highQuality: true }), { precision: 3 });
  await writeFile(SAIDA_GEOJSON, JSON.stringify(leve));

  await writeFile(SAIDA_LOADING, gerarModuloLoading(regioes));

  const kb = (texto) => `${(Buffer.byteLength(texto) / 1024).toFixed(1)} KB`;
  console.log(`GeoJSON das regiões: ${kb(JSON.stringify(leve))} (${leve.features.length} regiões)`);
  console.log(`Paths da animação do loading: ${kb(await readFile(SAIDA_LOADING, 'utf8'))}`);
}

function aneis(geometry) {
  if (geometry.type === 'Polygon') return [geometry.coordinates[0]];
  return geometry.coordinates.map((poligono) => poligono[0]);
}

function gerarModuloLoading(regioes) {
  const simplificadas = simplify(regioes, { tolerance: TOLERANCIA_LOADING, highQuality: true });
  const estado = union(simplificadas);

  const largura = 240;
  const altura = 190;
  const margem = 12;
  const pontos = simplificadas.features.flatMap((f) => aneis(f.geometry).flat());
  const xs = pontos.map((p) => p[0]);
  const ys = pontos.map((p) => p[1]);
  const [minX, maxX, minY, maxY] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const escala = Math.min((largura - margem * 2) / (maxX - minX), (altura - margem * 2) / (maxY - minY));
  const offX = (largura - (maxX - minX) * escala) / 2;
  const offY = (altura - (maxY - minY) * escala) / 2;
  const projetar = ([lon, lat]) => [
    (offX + (lon - minX) * escala).toFixed(1),
    (altura - (offY + (lat - minY) * escala)).toFixed(1),
  ];
  const caminho = (geometry) =>
    aneis(geometry)
      .map((anel) => anel.map((p, i) => `${i ? 'L' : 'M'}${projetar(p).join(' ')}`).join('') + 'Z')
      .join('');

  const paths = simplificadas.features.map((f) => caminho(f.geometry));
  return `// Arquivo gerado por scripts/gerar-mapas-regioes.mjs — não edite à mão.
// Regiões intermediárias de Minas Gerais projetadas num viewBox ${largura}x${altura}.
export const MG_MAPA_VIEWBOX = '0 0 ${largura} ${altura}';
export const MG_MAPA_REGIOES = ${JSON.stringify(paths, null, 2)};
export const MG_MAPA_CONTORNO = ${JSON.stringify(caminho(estado.geometry))};
`;
}

main().catch((erro) => {
  console.error(erro);
  process.exit(1);
});
