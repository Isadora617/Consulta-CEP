// Selecionando os elementos do HTML
const btnBuscar = document.getElementById('botaoBuscar');
const inputCep = document.getElementById('cep');
const resultadoDiv = document.getElementById('resultado');

// Função principal
function buscarCEP() {
    // Remove qualquer caractere que não seja número
    const cep = inputCep.value.replace(/\D/g, '');

    // Validação simples: verificar se tem 8 dígitos
    if (cep.length !== 8) {
        resultadoDiv.innerHTML = '<p class="erro">Por favor, digite um CEP válido com 8 números.</p>';
        return;
    }

    // Feedback visual de carregamento
    resultadoDiv.innerHTML = '<p>Buscando endereço...</p>';

    const url = `https://viacep.com.br/ws/${cep}/json/`;

    // Chamada à API
    fetch(url)
        .then(response => {
            if (!response.ok) throw new Error('Erro ao conectar com o servidor.');
            return response.json();
        })
        .then(data => {
            // A API ViaCEP retorna "erro: true" se o CEP não existir
            if (data.erro) {
                resultadoDiv.innerHTML = '<p class="erro">CEP não encontrado na base de dados.</p>';
            } else {
                // Exibe os dados formatados
                resultadoDiv.innerHTML = `
                    <p><strong>Logradouro:</strong> ${data.logradouro}</p>
                    <p><strong>Bairro:</strong> ${data.bairro}</p>
                    <p><strong>Cidade:</strong> ${data.localidade}</p>
                    <p><strong>Estado:</strong> ${data.uf}</p>
                    <p><strong>IBGE:</strong> ${data.ibge}</p>
                `;
            }
        })
        .catch(error => {
            resultadoDiv.innerHTML = `<p class="erro">Erro: ${error.message}</p>`;
        });
}

// Evento de clique no botão
btnBuscar.addEventListener('click', buscarCEP);

// Permite buscar ao apertar "Enter" no teclado
inputCep.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        buscarCEP();
    }
});