// ========== SELEÇÃO DE CATEGORIA ========== //
const botoesCategoria = document.querySelectorAll('.btn-cat');
let categoriaEscolhida = '';

botoesCategoria.forEach(botao => {
    botao.addEventListener('click', () => {
        // Remove a classe de todos
        botoesCategoria.forEach(b => b.classList.remove('selecionado'));
        // Adiciona na clicada
        botao.classList.add('selecionado');
        categoriaEscolhida = botao.dataset.cat;
        console.log('Categoria selecionada:', categoriaEscolhida);
    });
});

// ========== ENVIO DO FORMULÁRIO ========== //
function enviarReclamacao(event) {
    event.preventDefault(); // Impede recarregar a página

    const nome = document.getElementById('nome').value;
    const sala = document.getElementById('sala').value;
    const descricao = document.getElementById('descricao').value;

    // Validação simples
    if (!descricao.trim()) {
        alert('Por favor, descreva o que aconteceu!');
        return;
    }
    if (!categoriaEscolhida) {
        alert('Por favor, escolha uma categoria!');
        return;
    }

    // Simula envio com sucesso
    alert('✅ Reclamação enviada com sucesso! Obrigado pelo feedback.');
    
    // Limpa o formulário
    document.querySelector('.formulario').reset();
    botoesCategoria.forEach(b => b.classList.remove('selecionado'));
    categoriaEscolhida = '';
}
