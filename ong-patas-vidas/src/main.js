import './style.css';

document.querySelector('#app').innerHTML = `
  <main style="font-family: Arial, sans-serif; max-width: 720px; margin: 40px auto; padding: 0 20px;">
    <h1>ONG Patas &amp; Vidas</h1>
    <p>Portal de adoção responsável, transparência e apoio animal.</p>
    <section>
      <h2>Status do Sistema</h2>
      <p id="status-api">A aguardar verificação da API...</p>
    </section>
  </main>
`;

fetch('/api/health')
  .then((resposta) => resposta.json())
  .then((dados) => {
    document.querySelector('#status-api').textContent = dados.mensagem;
  })
  .catch(() => {
    document.querySelector('#status-api').textContent = 'API offline ou inacessível.';
  });