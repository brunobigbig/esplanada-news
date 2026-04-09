import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contato | Esplanada News',
  description: 'Entre em contato com a redação do Esplanada News.',
};

export default function ContatoPage() {
  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', padding: '48px 16px' }}>
      <span style={{ display: 'block', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#A0A0A0', marginBottom: '16px' }}>
        Institucional
      </span>
      <h1 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.02em', color: '#FFFFFF', marginBottom: '32px' }}>
        Contato
      </h1>
      <div style={{ height: '1px', backgroundColor: '#1a1a1a', marginBottom: '40px' }} />

      <p style={{ fontSize: '17px', lineHeight: '1.85', color: '#D0D0D0', marginBottom: '40px' }}>
        Para sugestões de pauta, denúncias, correções ou outros assuntos, fale diretamente com nossa redação.
        O Esplanada News protege suas fontes e garante sigilo em comunicações sensíveis.
      </p>

      <div style={{ padding: '24px', backgroundColor: '#0f0f0f', border: '1px solid #1a1a1a', marginBottom: '40px' }}>
        <p style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#555555', marginBottom: '8px' }}>
          E-mail da Redação
        </p>
        <a href="mailto:contato@esplanadanews.com" style={{ fontSize: '18px', color: '#F0F0F0', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
          contato@esplanadanews.com
        </a>
      </div>

      <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#555555', marginBottom: '8px' }}>
            Nome
          </label>
          <input
            type="text"
            name="name"
            placeholder="Seu nome"
            style={{ width: '100%', backgroundColor: '#0f0f0f', border: '1px solid #222222', color: '#F0F0F0', padding: '12px 16px', fontSize: '15px', outline: 'none' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#555555', marginBottom: '8px' }}>
            E-mail
          </label>
          <input
            type="email"
            name="email"
            placeholder="seu@email.com"
            style={{ width: '100%', backgroundColor: '#0f0f0f', border: '1px solid #222222', color: '#F0F0F0', padding: '12px 16px', fontSize: '15px', outline: 'none' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#555555', marginBottom: '8px' }}>
            Mensagem
          </label>
          <textarea
            name="message"
            rows={6}
            placeholder="Escreva sua mensagem..."
            style={{ width: '100%', backgroundColor: '#0f0f0f', border: '1px solid #222222', color: '#F0F0F0', padding: '12px 16px', fontSize: '15px', outline: 'none', resize: 'none' }}
          />
        </div>
        <button
          type="submit"
          style={{ alignSelf: 'flex-start', border: '1px solid #A0A0A0', color: '#A0A0A0', backgroundColor: 'transparent', padding: '12px 32px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', cursor: 'pointer' }}
        >
          Enviar
        </button>
      </form>
    </div>
  );
}
