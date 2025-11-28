// Array com as redações pré-carregadas
let redacoes = [];

// Função para carregar redações das imagens na pasta
function carregarRedacoes() {
    // Lista das redações disponíveis na pasta 'redacoes'
    const redacoesPredefinidas = [
        {
            id: 1,
            titulo: "POR QUE OS PREOCEDIMENTOS ESTÉTICOS ESTÃO AUMENTANDO ENTRE OS JOVENS?",
            autor: "Kauany Vitoria",
            arquivo: "redacoes/redacao1.jpg",
            tipo: "imagem"
        },
        {
            id: 2,
            titulo: "ACESSIBILIDADE E INCLUSÃO DE PESSOAS COM DEFICIÊNCIA NO BRASIL",
            autor: "Kauany Vitoria",
            arquivo: "redacoes/redacao2.jpg", 
            tipo: "imagem"
        },
        {
            id: 3,
            titulo: "PRINCIPAIS FATORES QUE INFLUENCIAM NA QUALIDADE DE VIDA E NO BEM-ESTAR DA POPULAÇÃO",
            autor: "Kauany Vitoria",
            arquivo: "redacoes/redacao3.jpg",
            tipo: "imagem"
        },

         {
            id: 4,
            titulo: "AS MUDANÇAS CLIMÁTICAS NO BRASIL E SEUS DESAFIOS",
            autor: "Kauany Vitoria",
            arquivo: "redacoes/redacao3.jpg",
            tipo: "imagem"
        },

         {
            id: 5,
            titulo: "AS CONSEQUÊNCIAS DO DESCARTE DE LIXO ELETRÔNICO",
            autor: "Kauany Vitoria",
            arquivo: "redacoes/redacao3.jpg",
            tipo: "imagem"
        },

         {
            id: 6,
            titulo: "O CONSUMO DE ULTRAPROCESSADOS E SUAS CONSEQUÊNCIAS À SAÚDE",
            autor: "Kauany Vitoria",
            arquivo: "redacoes/redacao3.jpg",
            tipo: "imagem"
        },

          {
            id: 7,
            titulo: "FATORES E EFEITOS DA DEPENDÊNCIA EM JOGOS DE APOSTAS NA WEB",
            autor: "Kauany Vitoria",
            arquivo: "redacoes/redacao3.jpg",
            tipo: "imagem"
        },

         {
            id: 8,
            titulo: "A IMPORTÂNCIA DO TRABALHO VOLUNTÁRIO NO COMBATE ÀS DESIGUALDADES SOCIAIS",
            autor: "Kauany Vitoria",
            arquivo: "redacoes/redacao3.jpg",
            tipo: "imagem"
        },

         {
            id: 9,
            titulo: "ADULTIZAÇÃO INFANTIL - CONSEQUÊNCIAS DA PERDA IRREPARÁVEL DA INFÂNCIA",
            autor: "Kauany Vitoria",
            arquivo: "redacoes/redacao3.jpg",
            tipo: "imagem"
        },

          {
            id: 10,
            titulo: "CAMINHOS PARA COMBATER O ETARISMO NAS RELAÇÕES SOCIAIS",
            autor: "Kauany Vitoria",
            arquivo: "redacoes/redacao3.jpg",
            tipo: "imagem"
        },

         {
            id: 11,
            titulo: "A IMPORTÂNCIA DA EDUCAÇÃO FINANCEIRA PARA OS JOVENS",
            autor: "Kauany Vitoria",
            arquivo: "redacoes/redacao3.jpg",
            tipo: "imagem"
        },

         {
            id: 12,
            titulo: "DESAFIOS PARA A VALORIZAÇÃO DA CULTURA POPULAR BRASILEIRA",
            autor: "Kauany Vitoria",
            arquivo: "redacoes/redacao3.jpg",
            tipo: "imagem"
        },

          {
            id: 13,
            titulo: "CAMINHOS PARA A UNIVERSALIZAÇÃO DO SANEAMENTO BÁSICO NO BRASIL",
            autor: "Kauany Vitoria",
            arquivo: "redacoes/redacao3.jpg",
            tipo: "imagem"
        },

          {
            id: 14,
            titulo: "O PAPEL DO ESPORTE COMO FERRAMENTA DE TRANSFORMAÇÃO SOCIAL",
            autor: "Kauany Vitoria",
            arquivo: "redacoes/redacao3.jpg",
            tipo: "imagem"
        },

    ];
    
    redacoes = redacoesPredefinidas;
    exibirRedacoes();
}

// Função para exibir as redações na página
function exibirRedacoes() {
    const container = document.getElementById('redacoes-container');
    container.innerHTML = '';

    // Exibir as redações existentes
    redacoes.forEach((redacao, index) => {
        const card = document.createElement('div');
        card.className = 'redacao-card';
        
        card.innerHTML = `
            <div>
                <div class="redacao-icon">📷</div>
                <img src="${redacao.arquivo}" alt="${redacao.titulo}" class="imagem-preview" 
                     onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjE1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZWNmMGYxIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzdmOGM4ZCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlbSBuw6NvIGVuY29udHJhZGE8L3RleHQ+PC9zdmc+'">
                <span class="tipo-redacao">Redação</span>
                <h3>${redacao.titulo}</h3>
                <p>por ${redacao.autor}</p>
            </div>
            <div class="acoes-redacao">
                <button class="btn" onclick="visualizarImagem(${index})">Ampliar Imagem</button>
            </div>
        `;
        
        container.appendChild(card);
    });

    // Adicionar cards vazios para completar 15 espaços
    const cardsVazios = 14 - redacoes.length;
    for (let i = 0; i < cardsVazios; i++) {
        const card = document.createElement('div');
        card.className = 'redacao-card';
        card.innerHTML = `
            <div>
                <div class="redacao-icon">+</div>
                <div class="imagem-preview" style="background: linear-gradient(135deg, #ecf0f1, #bdc3c7); display: flex; align-items: center; justify-content: center; color: #7f8c8d; font-size: 3rem;">
                    +
                </div>
                <h3>Espaço Disponível</h3>
                <p>Adicione mais redações</p>
            </div>
        `;
        container.appendChild(card);
    }
}

// Função para visualizar imagem em tamanho grande
function visualizarImagem(index) {
    const redacao = redacoes[index];
    if (redacao) {
        document.getElementById('modal-titulo-imagem').textContent = redacao.titulo;
        document.getElementById('modal-autor-imagem').textContent = `por ${redacao.autor}`;
        document.getElementById('modal-imagem-grande').src = redacao.arquivo;
        document.getElementById('modal-imagem-grande').alt = redacao.titulo;
        document.getElementById('modal-imagem').style.display = 'block';
    }
}

// Função para fechar o modal de imagem
function fecharModalImagem() {
    document.getElementById('modal-imagem').style.display = 'none';
}

// Inicializar a página quando carregar
document.addEventListener('DOMContentLoaded', function() {
    // Fechar modais ao clicar fora deles
    window.addEventListener('click', function(event) {
        const modalImagem = document.getElementById('modal-imagem');
        
        if (event.target === modalImagem) {
            fecharModalImagem();
        }
    });

    // Fechar modal com tecla ESC
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            fecharModalImagem();
        }
    });

    // Carregar as redações ao inicializar a página
    carregarRedacoes();
});

// Função para adicionar nova redação (para uso futuro)
function adicionarRedacao(novaRedacao) {
    // Encontrar o próximo ID disponível
    const novoId = Math.max(...redacoes.map(r => r.id)) + 1;
    
    // Adicionar a nova redação
    redacoes.push({
        id: novoId,
        ...novaRedacao
    });
    
    // Atualizar a exibição
    exibirRedacoes();
    
    console.log('Redação adicionada:', novaRedacao);
    console.log('Total de redações:', redacoes.length);
}