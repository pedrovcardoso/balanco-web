import { createPortal } from 'react-dom';
import QrCode from '../../../shared/components/ui/QrCode.jsx';
import { EQUIPE, PUBLICACOES, SOBRE_O_PROJETO, enderecoDoSite } from '../../../shared/constants/creditos.js';
import AdministracaoPublicaChapter from '../chapters/AdministracaoPublicaChapter.jsx';
import ControleCidadaniaChapter from '../chapters/ControleCidadaniaChapter.jsx';
import RelatoriosFiscaisChapter from '../chapters/RelatoriosFiscaisChapter.jsx';
import { BALANCO_CHAPTER_BY_ID, SECTION_TITLES } from '../constants/sections.js';
import logoGovMg from '@assets/images/logo-govmg.png';
import logoSef from '@assets/images/logo-sef.png';
import logoTesouro from '@assets/images/logo-tesouro.png';
import logoSccg from '@assets/images/logo-sccg.png';
import fotoIgrejas from '@assets/images/balanco/capa-pdf/igrejas.jpg';
import fotoAleijadinho from '@assets/images/balanco/capa-pdf/aleijadinho.jpg';
import fotoPampulha from '@assets/images/balanco/capa-pdf/igrejinha_pampulha.jpg';
import fotoQueijo from '@assets/images/balanco/capa-pdf/foto_queijo.jpg';
import fotoCachaca from '@assets/images/balanco/capa-pdf/foto_cachaca.jpg';
import fotoMesa from '@assets/images/balanco/capa-pdf/foto_mesa.jpg';
import fotoCongado from '@assets/images/balanco/capa-pdf/congado_tambor.jpg';
import fotoTapetes from '@assets/images/balanco/capa-pdf/tapetes.jpg';
import fotoLivros from '@assets/images/balanco/capa-pdf/livros_guimaraes.jpg';

const CAPITULOS = {
  'chapter-1': AdministracaoPublicaChapter,
  'chapter-2': RelatoriosFiscaisChapter,
  'chapter-3': ControleCidadaniaChapter,
};

// Cada capa tem a cor do volume (a mesma da estante) e três fotos de Minas. As fotos são JPEG
// (capa-pdf/) porque o Chrome embute JPEG no PDF como está; WebP viraria pixels brutos, 1 MB cada.
const CAPAS = {
  'chapter-1': { tema: 'laranja', fotos: [fotoIgrejas, fotoAleijadinho, fotoPampulha] },
  'chapter-2': { tema: 'azul', fotos: [fotoQueijo, fotoMesa, fotoCachaca] },
  'chapter-3': { tema: 'verde', fotos: [fotoCongado, fotoTapetes, fotoLivros] },
  todos: { tema: 'todos', fotos: [fotoIgrejas, fotoQueijo, fotoCongado] },
};

const LOGOS = [
  { src: logoGovMg, alt: 'Governo de Minas Gerais' },
  { src: logoSef, alt: 'Secretaria de Estado de Fazenda' },
  { src: logoTesouro, alt: 'Tesouro Estadual' },
  { src: logoSccg, alt: 'Superintendência Central de Contadoria Geral' },
];

function Logos() {
  return (
    <div className="impressao-logos">
      {LOGOS.map(({ src, alt }) => (
        <img key={alt} src={src} alt={alt} />
      ))}
    </div>
  );
}

// Raios de sol do fundo da capa, desenhados em SVG: gradientes cônicos saem com a cor errada em PDF.
const RAIOS = Array.from({ length: 24 }, (_, i) => {
  const angulo = (a) => [185 + 400 * Math.cos(a), 40 + 400 * Math.sin(a)].map((n) => n.toFixed(1)).join(' ');
  const inicio = (i * 2 * Math.PI) / 24;
  return `M185 40L${angulo(inicio)}L${angulo(inicio + Math.PI / 24)}Z`;
}).join('');

function Capa({ cadernos }) {
  const umCaderno = cadernos.length === 1;
  const { tema, fotos } = CAPAS[umCaderno ? cadernos[0].id : 'todos'];
  return (
    <section className={`impressao-capa capa-${tema}`}>
      <svg className="capa-raios" viewBox="0 0 210 297" preserveAspectRatio="none" aria-hidden="true">
        <path d={RAIOS} />
      </svg>
      <div className="capa-topo">
        <span className="capa-selo">Informações Contábeis</span>
        <h1>
          Balanço
          <br />
          Cidadão
        </h1>
        <p className="capa-ano">2025</p>
      </div>

      <div className="capa-fotos" aria-hidden="true">
        {fotos.map((foto) => (
          <span key={foto} className="capa-foto">
            <img src={foto} alt="" />
          </span>
        ))}
      </div>

      <div className="capa-volume">
        <span className="capa-volume-numero">{umCaderno ? cadernos[0].volume : 'Vols. 01 a 03'}</span>
        <h2>{umCaderno ? cadernos[0].title : 'Os três cadernos'}</h2>
        <p>
          {umCaderno
            ? cadernos[0].description
            : 'Administração pública, relatórios fiscais e controle social em Minas Gerais, em linguagem simples.'}
        </p>
      </div>

      <footer className="capa-rodape">
        <Logos />
      </footer>
    </section>
  );
}

// Linha do sumário: título, pontilhado e número da página, tudo como link interno do PDF.
// Enquanto o número não é conhecido (1ª passada do gerador), um "00" invisível guarda o espaço.
function LinhaDoSumario({ alvo, numero, children, destaque = false }) {
  return (
    <li className={destaque ? 'sumario-destaque' : undefined}>
      <a href={`#${alvo}`}>
        <span className="sumario-titulo">{children}</span>
        <span className="sumario-pontos" aria-hidden="true" />
        <span className={numero ? 'sumario-pagina' : 'sumario-pagina pendente'}>{numero ?? '00'}</span>
      </a>
    </li>
  );
}

// Versão em PDF dos cadernos. scripts/gerar-pdfs.mjs abre a rota interna /balanco/pdf, que monta
// este componente direto no <body>, e salva o resultado em public/cadernos/.
// Estrutura de livro: capa, folha de rosto com sumário, capítulos e créditos (sempre a última página).
export default function CadernoImpressao({ bookIds, paginas = {} }) {
  if (!bookIds?.length) return null;
  const cadernos = bookIds.map((id) => BALANCO_CHAPTER_BY_ID[id]);
  const umCaderno = cadernos.length === 1;
  const site = enderecoDoSite();

  return createPortal(
    <div id="caderno-impressao" className="balanco-impressao">
      <Capa cadernos={cadernos} />

      <section className={umCaderno ? 'impressao-rosto' : 'impressao-rosto rosto-compacto'}>
        <p className="impressao-sobretitulo">Informações Contábeis 2025</p>
        <h1>Balanço Cidadão</h1>
        <p className="impressao-subtitulo">
          {umCaderno ? `${cadernos[0].volume} · ${cadernos[0].title}` : 'Os três cadernos'}
        </p>

        <h2>Sumário</h2>
        {cadernos.map((caderno) => (
          <div key={caderno.id} className="impressao-sumario">
            {!umCaderno && <h3>{`${caderno.volume} · ${caderno.title}`}</h3>}
            <ol>
              {caderno.sections.map((secao, indice) => (
                <LinhaDoSumario key={secao} alvo={secao} numero={paginas[secao]}>
                  {`${indice + 1}. ${SECTION_TITLES[secao]}`}
                </LinhaDoSumario>
              ))}
            </ol>
          </div>
        ))}
        <ol className="impressao-sumario">
          <LinhaDoSumario alvo="creditos" numero={paginas.creditos} destaque>
            Créditos e mais informações
          </LinhaDoSumario>
        </ol>

        <div className="impressao-site rosto-site">
          <QrCode valor={site} tamanho={132} titulo="QR code para o site do Balanço Cidadão" />
          <div>
            <h3>Leia também no celular</h3>
            <p>Aponte a câmera para o código ou digite o endereço:</p>
            <a className="impressao-site-url" href={site}>
              {site}
            </a>
          </div>
        </div>
      </section>

      {cadernos.map((caderno) => {
        const Capitulo = CAPITULOS[caderno.id];
        return (
          <section key={caderno.id} className="impressao-capitulo">
            <header className="impressao-capitulo-cabeca">
              <span>{caderno.volume}</span>
              <h2>{caderno.title}</h2>
            </header>
            <article className="web-content">
              <Capitulo />
            </article>
          </section>
        );
      })}

      <section id="creditos" className="impressao-creditos">
        <header>
          <h2>Créditos</h2>
          {SOBRE_O_PROJETO.map((paragrafo) => (
            <p key={paragrafo}>{paragrafo}</p>
          ))}
        </header>

        <div className="impressao-equipe">
          <div>
            <h3>Elaboração</h3>
            <ul>
              {EQUIPE.elaboracao.map(({ nome, papel }) => (
                <li key={nome}>
                  <strong>{nome}</strong>
                  <span>{papel}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Equipe técnica</h3>
            <ul>
              {EQUIPE.equipeTecnica.map((nome) => (
                <li key={nome}>{nome}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Revisão técnica</h3>
            <ul>
              {EQUIPE.revisaoTecnica.map((nome) => (
                <li key={nome}>{nome}</li>
              ))}
            </ul>
            <h3>Revisão final</h3>
            <ul>
              {EQUIPE.revisaoFinal.map((nome) => (
                <li key={nome}>{nome}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="impressao-publicacoes">
          <h3>Para saber mais</h3>
          <ul>
            {PUBLICACOES.map(({ titulo, descricao, url }) => (
              <li key={url}>
                <strong>{titulo}</strong>
                <span>{descricao}</span>
                <a className="impressao-url" href={url}>
                  {url}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="impressao-site">
          <QrCode valor={site} tamanho={132} titulo="QR code para o site do Balanço Cidadão" />
          <div>
            <h3>Leia, jogue e acompanhe on-line</h3>
            <p>
              Aponte a câmera do celular para o código ou digite o endereço abaixo. No site você encontra a história em
              quadrinhos, a trilha de jogos e os dados de O Balanço na Prática.
            </p>
            <a className="impressao-site-url" href={site}>
              {site}
            </a>
          </div>
        </div>

        <footer className="impressao-creditos-rodape">
          <Logos />
          <p>
            Secretaria de Estado de Fazenda de Minas Gerais · Superintendência Central de Contadoria Geral (SCCG) ·
            Balanço Cidadão 2025
          </p>
        </footer>
      </section>
    </div>,
    document.body,
  );
}
