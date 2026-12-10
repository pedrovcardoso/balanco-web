import { useMemo } from 'react';
import QRCode from 'qrcode';

// QR code em SVG, gerado de forma síncrona: precisa estar pronto no mesmo instante em que a
// página de impressão é montada (o Ctrl+P não espera nada assíncrono).
export default function QrCode({ valor, tamanho = 160, cor = '#1f1206', titulo }) {
  const { lado, caminho } = useMemo(() => {
    const { modules } = QRCode.create(valor, { errorCorrectionLevel: 'M' });
    const partes = [];
    for (let linha = 0; linha < modules.size; linha += 1) {
      for (let coluna = 0; coluna < modules.size; coluna += 1) {
        if (modules.get(linha, coluna)) partes.push(`M${coluna + 4} ${linha + 4}h1v1h-1z`);
      }
    }
    // 4 módulos de margem branca ao redor, como pede a norma do QR code.
    return { lado: modules.size + 8, caminho: partes.join('') };
  }, [valor]);

  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox={`0 0 ${lado} ${lado}`}
      role="img"
      aria-label={titulo || `QR code para ${valor}`}
      shapeRendering="crispEdges"
    >
      <rect width={lado} height={lado} fill="#fff" />
      <path d={caminho} fill={cor} />
    </svg>
  );
}
