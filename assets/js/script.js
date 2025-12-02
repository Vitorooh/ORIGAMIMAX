
let bannerImg = document.getElementById('imagensBanner');

function carrossel() {
    let imgans = bannerImg.querySelectorAll('.img')[0];
    bannerImg.appendChild(imgans);
    setTimeout(carrossel, 4000);
}

carrossel();

// Referências aos elementos do modal
var cardAfter = document.getElementById('card-after');
var fundoFosco = document.getElementById('fundo-fosco');
var h2Card = document.getElementById('h2-card');
var pCard = document.getElementById('pCard');
var modal = document.getElementById('modal-image')

// Inicialmente esconde o modal
fundoFosco.style.display = 'none';
cardAfter.style.display = 'none';

// Dados dos cards para cada número
const cardData = {
    1: {
        titulo: "Kits Iniciantes",
        descricao: "Inclui papéis coloridos e instruções para 10 origamis básicos. Perfeito para quem está começando no mundo do origami. O kit contém: 100 folhas de papel colorido, livro de instruções com diagramas passo a passo, ferramentas básicas de dobra e acesso ao grupo de iniciantes online.",
         imagem: "assets/source/img/kitIniciante.png"
    },
    2: {
        titulo: "Kits Avançados",
        descricao: "Para quem quer desafios maiores, com papéis especiais e modelos complexos. Inclui: Papéis washi japoneses autênticos, instruções para 5 modelos complexos (dragão, fênix, samurai, etc.), ferramentas profissionais de dobra e suporte premium com mestres origamistas.",
         imagem: "assets/source/img/Avançaddo.png"
    },
    3: {
        titulo: "Origamis Prontos",
        descricao: "Peças decorativas montadas por nossos artesãos para presentear ou decorar ambientes. Coleção inclui: Tsuru (garça) da sorte, flor de lótus, borboletas, animais da selva e modelos personalizados sob encomenda. Todas as peças são assinadas pelo artesão.",
         imagem: "assets/source/img/Prontos.png"
    },
    4: {
        titulo: "Workshops Online",
        descricao: "Aulas ao vivo para aprender técnicas com nossos mestres de origami. Oferecemos: Aulas semanais temáticas, workshops mensais com convidados internacionais, acesso à biblioteca de gravações, certificado de participação e comunidade exclusiva de alunos.",
         imagem: "assets/source/img/Workshop.png"
    },
    5: {
        titulo: "Papéis Especiais",
        descricao: "Variedade de papéis importados e nacionais para todos os tipos de projetos. Catálogo inclui: Papel washi tradicional japonês, papel duo-face (cores diferentes em cada lado), papel metalizado, papel texturizado, papel translúcido e papéis temáticos (natal, primavera, etc.).",
         imagem: "assets/source/img/papeis.png"
    },
    6: {
        titulo: "E-books Exclusivos",
        descricao: "Tutoriais passo a passo com modelos exclusivos da OrigamiMax. Coleção completa: 'Origami para Iniciantes' (50 modelos), 'Animais Fantásticos' (30 criaturas mitológicas), 'Flores e Plantas' (25 modelos botânicos), 'Origami Modular Avançado' (15 projetos 3D complexos).",
        imagem: `assets/source/img/ebooks.png`
    }
};

function abrirCard(numberCard) {
    if (cardData[numberCard]) {
        // Atualiza o conteúdo do modal com os dados do card clicado
        h2Card.textContent = cardData[numberCard].titulo;
        pCard.textContent = cardData[numberCard].descricao;
        modal.src = cardData[numberCard].imagem;
        
        // Mostra o modal e o fundo fosco
        cardAfter.style.display = 'block';
        fundoFosco.style.display = 'block';
    }
}

function fecharCard() {
    cardAfter.style.display = 'none';
    fundoFosco.style.display = 'none';
}

// Fecha o modal se clicar no fundo fosco
fundoFosco.addEventListener('click', fecharCard);