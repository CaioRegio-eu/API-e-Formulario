
$(document).ready(function() {
    // Função que consome a API
    function obterPrecoBTC() {
        const url = 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=brl';

        // Iniciando o efeito de carregamento no botão
        $('#btn-atualizar').text('Carregando...').prop('disabled', true);

        $.ajax({
            url: url,
            method: 'GET',
            success: function(resposta) {
                // A API retorna algo como { "bitcoin": { "brl": 300000 } }
                const valor = resposta.bitcoin.brl;
                
                // Formata o número para moeda brasileira (R$)
                const valorFormatado = valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

                // Atualiza o HTML com o valor recebido
                $('#preco-btc').hide().text(valorFormatado).fadeIn();
                $('#data-atualizacao').text('Última atualização: ' + new Date().toLocaleTimeString());
            },
            error: function() {
                alert('Erro ao buscar dados da API. Tente novamente mais tarde.');
            },
            complete: function() {
                // Restaura o botão
                $('#btn-atualizar').text('ATUALIZAR PREÇO').prop('disabled', false);
            }
        });
    }

    // Evento de clique no botão
    $('#btn-atualizar').click(function() {
        obterPrecoBTC();
    });

    // Chama a função uma vez ao carregar a página
    obterPrecoBTC()
});