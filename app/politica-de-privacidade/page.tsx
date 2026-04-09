import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Política de Privacidade | Esplanada News',
  description: 'Política de privacidade e proteção de dados do Esplanada News, em conformidade com a LGPD.',
};

const section = (title: string, body: React.ReactNode) => (
  <section style={{ marginBottom: '40px' }}>
    <h2 style={{ fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#F0F0F0', marginBottom: '16px' }}>
      {title}
    </h2>
    <div style={{ fontSize: '16px', lineHeight: '1.85', color: '#D0D0D0' }}>{body}</div>
  </section>
);

export default function PoliticaPrivacidadePage() {
  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', padding: '48px 16px' }}>
      <span style={{ display: 'block', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#A0A0A0', marginBottom: '16px' }}>
        Institucional
      </span>
      <h1 style={{ fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.02em', color: '#FFFFFF', marginBottom: '32px' }}>
        Política de Privacidade
      </h1>
      <div style={{ height: '1px', backgroundColor: '#1a1a1a', marginBottom: '40px' }} />

      {section('1. Coleta de Dados', <p>O Esplanada News coleta dados pessoais fornecidos voluntariamente pelo usuário ao entrar em contato com a redação. Também coletamos dados de navegação automaticamente — como endereço IP, tipo de dispositivo e páginas visitadas — por meio de cookies e tecnologias similares.</p>)}

      {section('2. Uso dos Dados', <p>Os dados coletados são utilizados para: responder a contatos e solicitações; analisar o tráfego e melhorar a qualidade do conteúdo; cumprir obrigações legais. Não vendemos dados pessoais a terceiros.</p>)}

      {section('3. Cookies', <p>Utilizamos cookies essenciais para o funcionamento do site e cookies analíticos para compreender como os leitores interagem com o conteúdo. Você pode desativar cookies nas configurações do seu navegador.</p>)}

      {section('4. Direitos do Titular', (
        <div>
          <p style={{ marginBottom: '12px' }}>Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você tem direito a:</p>
          <ul style={{ paddingLeft: '24px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <li>Confirmação da existência de tratamento dos seus dados;</li>
            <li>Acesso aos seus dados pessoais;</li>
            <li>Correção de dados incompletos ou inexatos;</li>
            <li>Anonimização, bloqueio ou eliminação de dados desnecessários;</li>
            <li>Portabilidade dos dados;</li>
            <li>Revogação do consentimento a qualquer momento.</li>
          </ul>
        </div>
      ))}

      {section('5. Retenção de Dados', <p>Os dados pessoais são mantidos pelo tempo necessário para cumprir as finalidades descritas nesta política ou conforme exigido por lei.</p>)}

      {section('6. Segurança', <p>Adotamos medidas técnicas e organizacionais para proteger seus dados contra acesso não autorizado. O site utiliza conexão segura HTTPS.</p>)}

      {section('7. Contato — DPO', (
        <p>
          Para exercer seus direitos ou esclarecer dúvidas:{' '}
          <a href="mailto:privacidade@esplanadanews.com" style={{ color: '#A0A0A0', textDecoration: 'underline' }}>
            privacidade@esplanadanews.com
          </a>
        </p>
      ))}

      <p style={{ fontSize: '13px', color: '#333333', marginTop: '48px' }}>
        Última atualização: abril de 2026.
      </p>
    </div>
  );
}
