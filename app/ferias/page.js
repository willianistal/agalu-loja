export const metadata = {
  title: 'AGALU - Estamos de férias',
  robots: { index: false, follow: false },
};

export default function Ferias() {
  var numero = process.env.NEXT_PUBLIC_WHATSAPP || '5511920502244';
  var retorno = process.env.FERIAS_RETORNO || '';
  var texto = 'Olá! Vi que a AGALU está de férias. Gostaria de deixar meu contato.';
  var link = 'https://wa.me/' + numero + '?text=' + encodeURIComponent(texto);

  return (
    <div style={{ maxWidth: 560, margin: '60px auto', padding: '0 20px', textAlign: 'center' }}>
      <h1 style={{ fontSize: 32, marginBottom: 12 }}>Estamos de férias</h1>
      <p style={{ fontSize: 18, lineHeight: 1.5, marginBottom: 8 }}>
        A loja da AGALU está temporariamente fechada para pedidos.
      </p>
      {retorno ? (
        <p style={{ fontSize: 18, lineHeight: 1.5, marginBottom: 8 }}>
          <strong>Voltamos em {retorno}.</strong>
        </p>
      ) : null}
      <p style={{ fontSize: 18, lineHeight: 1.5, marginBottom: 28 }}>
        Para falar com a gente, chame no WhatsApp e responderemos assim que retornarmos.
      </p>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'inline-block',
          background: '#25D366',
          color: '#fff',
          padding: '14px 28px',
          borderRadius: 8,
          fontSize: 18,
          fontWeight: 700,
          textDecoration: 'none',
        }}
      >
        Chamar no WhatsApp
      </a>
    </div>
  );
}
