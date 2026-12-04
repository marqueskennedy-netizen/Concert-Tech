// Selecionar categoria
const botoesCat = document.querySelectorAll('.cat');
botoesCat.forEach(botao => {
    botao.addEventListener('click', () => {
        botoesCat.forEach(b => b.classList.remove('ativo'));
        botao.classList.add('ativo');
    });
});