// Sons curtos de acerto, erro e aviso de tempo, sintetizados com Web Audio (sem arquivos para baixar).
// São só um reforço para quem não está olhando a tela: toda informação também aparece escrita
// e é anunciada ao leitor de tela. Ficam desligados por padrão (preferência "sons").

let contexto = null;

function obterContexto() {
  if (typeof window === 'undefined') return null;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!contexto) contexto = new AudioContextClass();
  if (contexto.state === 'suspended') contexto.resume().catch(() => {});
  return contexto;
}

function tocarNotas(notas) {
  const ctx = obterContexto();
  if (!ctx) return;
  let inicio = ctx.currentTime;
  notas.forEach(({ frequencia, duracao, tipo = 'sine', volume = 0.18 }) => {
    const oscilador = ctx.createOscillator();
    const ganho = ctx.createGain();
    oscilador.type = tipo;
    oscilador.frequency.value = frequencia;
    // Envelope curto para não estalar.
    ganho.gain.setValueAtTime(0.0001, inicio);
    ganho.gain.exponentialRampToValueAtTime(volume, inicio + 0.02);
    ganho.gain.exponentialRampToValueAtTime(0.0001, inicio + duracao);
    oscilador.connect(ganho).connect(ctx.destination);
    oscilador.start(inicio);
    oscilador.stop(inicio + duracao + 0.02);
    inicio += duracao * 0.85;
  });
}

export const SONS = {
  // Duas notas subindo: dó → sol.
  acerto: () => tocarNotas([{ frequencia: 523, duracao: 0.12 }, { frequencia: 784, duracao: 0.2 }]),
  // Duas notas descendo, timbre mais grave.
  erro: () => tocarNotas([{ frequencia: 330, duracao: 0.14, tipo: 'triangle' }, { frequencia: 247, duracao: 0.24, tipo: 'triangle' }]),
  // Bipe curto, para os últimos segundos do cronômetro.
  aviso: () => tocarNotas([{ frequencia: 880, duracao: 0.09, volume: 0.12 }]),
  // Arpejo de conclusão da fase.
  vitoria: () => tocarNotas([523, 659, 784, 1047].map((frequencia) => ({ frequencia, duracao: 0.13 }))),
};

export function tocarSom(nome, ligado) {
  if (!ligado) return;
  try {
    SONS[nome]?.();
  } catch {
    // Áudio bloqueado pelo navegador: o retorno visual e falado continua valendo.
  }
}
