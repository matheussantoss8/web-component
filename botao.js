class MeuBotao extends HTMLElement {
  connectedCallback() {
    const texto = this.getAttribute('texto') || 'Clique aqui';

    this.innerHTML = `
      <button style="padding: 10px 16px; border: none; background: black; color: white; border-radius: 8px; cursor: pointer;">
        ${texto}
      </button>
    `;

    const botao = this.querySelector('button');

    botao.addEventListener('click', () => {
      alert('Você clicou no botão seu gay');
    });
  }
}

if (!customElements.get('meu-botao')) {
  customElements.define('meu-botao', MeuBotao);
}

export default MeuBotao;