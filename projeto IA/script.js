const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Ao sair da escola, você encontra uma nova tecnologia: um assistente virtual que pode responder a todas as perguntas e ainda criar vídeos e músicas realistas. Qual o seu primeiro pensamento?",
        alternativas: [
            {
                texto: "Isso é perigoso!",
                afirmacao: "Ficou preocupado com as possíveis consequências dessa tecnologia."
            },
            {
                texto: "Que incrível!",
                afirmacao: "Quis explorar essa nova tecnologia para aprender mais."
            }
        ]
    },
    {
        enunciado: "Depois de descobrir sobre essa tecnologia chamada Assistente Virtual, uma professora de ciências decide fazer uma série de aulas sobre como utilizá-la. Ao final da aula, ela pede para você escrever um trabalho sobre como usar essa tecnologia na educação. Como você reage?",
        alternativas: [
            {
                texto: "Pesquiso com o assistente para encontrar informações relevantes e explicações simples para o meu trabalho.",
                afirmacao: "Usou a tecnologia para pesquisar de maneira rápida e prática."
            },
            {
                texto: "Escrevo o trabalho com base nas minhas próprias ideias, conversa com os colegas e algumas pesquisas na internet.",
                afirmacao: "Prefere usar suas próprias habilidades e o conhecimento adquirido nas aulas."
            }
        ]
    },
    {
        enunciado: "Após escrever o trabalho, a professora organiza uma discussão sobre as novas tecnologias. Durante a conversa, ela pergunta como você vê o impacto da IA no futuro do trabalho. Qual a sua posição nesse debate?",
        alternativas: [
            {
                texto: "Acredito que a IA pode trazer novas possibilidades de trabalho e melhorar o que as pessoas já fazem.",
                afirmacao: "Defende que a IA pode ser uma aliada na criação de novos empregos e oportunidades."
            },
            {
                texto: "Estou preocupado com a automação e como ela pode afetar o emprego de muitas pessoas.",
                afirmacao: "Sua preocupação com o impacto da IA no emprego gerou um debate sobre ética e o uso responsável da tecnologia."
            }
        ]
    },
    {
        enunciado: "No final da discussão, a professora pede para você criar uma imagem que ilustre sua visão sobre a Inteligência Artificial. Como você procede?",
        alternativas: [
            {
                texto: "Crio a imagem usando um programa simples de design, como o Paint.",
                afirmacao: "Decidiu ensinar outros colegas a usar ferramentas básicas de design digital."
            },
            {
                texto: "Uso um gerador de imagens por IA para criar uma representação mais rápida e detalhada.",
                afirmacao: "Agora, compartilha com outros como usar geradores de IA para criar conteúdo visual de forma rápida."
            }
        ]
    },
    {
        enunciado: "Você tem um projeto de ciências em grupo e, devido à falta de tempo, um dos colegas usou a IA para gerar o conteúdo. O problema é que o trabalho ficou igual ao de outras pessoas. O que você faz?",
        alternativas: [
            {
                texto: "Acho que usar a IA para completar o trabalho está tudo bem, não vejo problema nisso.",
                afirmacao: "Começou a depender da IA para realizar atividades, mas percebe que isso não é o melhor caminho."
            },
            {
                texto: "Embora a IA seja útil, é preciso revisar o trabalho e garantir que ele tenha a nossa contribuição pessoal.",
                afirmacao: "Entendeu que os textos gerados pela IA devem ser apenas uma base e não o resultado final."
            }
        ]
    }
];


let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "Em 2075...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();
