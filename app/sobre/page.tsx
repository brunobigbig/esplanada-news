import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sobre | Esplanada News',
  description: 'Conheça o Esplanada News, portal independente de jornalismo político de Brasília.',
};

export default function SobrePage() {
  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', padding: '48px 16px' }}>
      <span style={{ display: 'block', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#A0A0A0', marginBottom: '16px' }}>
        Institucional
      </span>
      <h1 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.02em', color: '#FFFFFF', marginBottom: '32px' }}>
        Sobre
      </h1>
      <div style={{ height: '1px', backgroundColor: '#1a1a1a', marginBottom: '40px' }} />

      <div style={{ fontSize: '17px', lineHeight: '1.85', color: '#D0D0D0', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <p>
          <strong style={{ color: '#FFFFFF' }}>Esplanada News</strong> é um portal independente de jornalismo
          político sediado em Brasília. Cobrimos poder, política e os bastidores do governo do
          Distrito Federal com rigor investigativo e compromisso com a verdade.
        </p>
        <p>
          Nossa cobertura foca nas estruturas de poder que moldam o cotidiano do DF e do país:
          o Congresso Nacional, o GDF, as agências reguladoras, os partidos e os atores que movem
          a política brasileira. Não perseguimos audiência fácil — perseguimos o fato relevante.
        </p>
        <p>
          Somos editorialmente independentes. Não aceitamos patrocínios que comprometam nossa
          cobertura. Nossa sustentabilidade vem de leitores que valorizam jornalismo de qualidade.
        </p>
        <p>
          A redação do Esplanada News é composta por jornalistas com experiência em cobertura
          institucional, legislativa e investigativa, comprometidos com os princípios éticos da
          profissão: verificação, pluralidade e transparência.
        </p>
      </div>

      <div style={{ marginTop: '48px', padding: '24px', backgroundColor: '#0f0f0f', border: '1px solid #1a1a1a' }}>
        <p style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#555555', marginBottom: '8px' }}>
          Contato da Redação
        </p>
        <a href="mailto:contato@esplanadanews.com" style={{ fontSize: '16px', color: '#A0A0A0', textDecoration: 'underline' }}>
          contato@esplanadanews.com
        </a>
      </div>
    </div>
  );
}
