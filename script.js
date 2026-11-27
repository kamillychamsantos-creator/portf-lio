const DADOS = {
  nome: "Kamilly Cham",
  papel: ["desenvolvedora de sistemas", "estudante & builder", "curiosa por tecnologia"],
  status: "disponível para projetos",
  bio: "Olá, eu sou a Cham, tenho 16 anos, estudo no Colégio Estadual José Pioli, e estou no 2°Ano do Ensino Médio-TDS (Técnico em Desenvolvimento de Sistemas). Gosto de construir tabelas e sites. Tenho 2 cursos com certificado por fora da escola, Informática Básica, Excel Avançado, e estou fazendo um curso de Administração.",
  sobre: {
    paragrafo1: "Meu primeiro contato com o Desenvolvimento de Sistemas foi na escola. No começo, achei o aprendizado um pouco desafiador por conta da complexidade da área, mas após me aprofundar e praticar bastante, consegui evoluir e passar a criar meus próprios sites. Hoje, desenvolvo projetos com temas bem variados — como lojas de roupas, vitrines de carros e cardápios digitais — e busco me qualificar cada vez mais no setor de tecnologia, uma área que considero muito interessante e dinâmica.",
    paragrafo2: "Tenho grande interesse pela área de Desenvolvimento de Sistemas e pretendo me aprofundar nos estudos, pois compreendo os diversos benefícios que o setor tecnológico proporciona. Meu objetivo atual é conquistar um estágio na área para ganhar experiência de mercado, embora não pretenda seguir carreira especificamente como desenvolvedor no longo prazo.",
    timeline: [
      { data: "2025", texto: "Início do curso de <strong>Desenvolvimento de Sistemas</strong>." },
      { data: "2026", texto: "Primeiro projeto: <strong>Alura</strong>" },
      { data: "2026", texto: "Segundo projeto solo: <strong>Tabela Interativa</strong>" },
      { data: "2026", texto: "Primeiro projeto em equipe: <strong>Elie House</strong>" },
      { data: "2026", texto: "Segundo projeto em equipe: <strong>Alerta Vendaval</strong>" },
      { data: "2026", texto: "Aprofundamento em <strong>Back-end</strong> e <strong>Front-end</strong>" }
    ]
  },
  curriculoUrl: "Curriculo.cham.pdf",
  email: "kamillycham14@gmail.com",
  redes: [
    { nome: "GitHub", url: "https://github.com/kamillychamsantos-creator" },
    { nome: "Linkedin", url: "https://www.linkedin.com/in/kamilly-dos-santos-b59031451/" },
    { nome: "Instagram", url: "https://www.instagram.com/cham.xk_/"}
  ],
  projetos: [
    {
      versao: "v1.0",
      titulo: "Alura Plus",
      data: "Abr 2026",
      descricao: "O Alura-Plus é uma landing page desenvolvida em HTML e CSS para apresentar uma plataforma de assinatura. O projeto facilita a decisão de compra ao centralizar os benefícios da oferta em uma página direta e elimina dúvidas sobre a compatibilidade do serviço ao destacar o acesso em TVs, computadores, celulares e notebooks.",
      tags: ["HTML", "CSS"],
      imagem: "screenshot.png.png",
      linkDemo: "https://alura-plus-chi-blond-63.vercel.app/",
      linkRepo: "https://github.com/kamillychamsantos-creator/Alura-Plus"
    },
    {
      versao: "v1.1",
      titulo: "Tabela Interativa",
      data: "Julh 2026",
      descricao: "O Sistema de Tabela Inteligente é uma aplicação web para o cadastro e controle de inventário de produtos por categoria, preço, quantidade e status. O projeto resolve a desorganização no gerenciamento manual de estoque ao centralizar as informações em uma interface rápida e visual para acompanhar a disponibilidade dos itens.",
      tags: ["HTML", "CSS", "SCRIPT"],
      imagem: "screenshot.png",
      linkDemo: "https://tabelainterativa-liard.vercel.app/",
      linkRepo: "https://github.com/kamillychamsantos-creator/Tabela-Interativa"
    },

    {
      versao: "v1.2",
      titulo: "Tabela Fixa",
      data: "Maio 2026",
      descricao: "Este projeto é uma interface web em HTML e CSS para controle visual de inventário de produtos. Ele resolve a desorganização e a dificuldade de leitura de listas de mercadorias ao padronizar dados como preço, categoria e quantidade em uma tabela limpa, utilizando cores de destaque para alertar rapidamente sobre itens esgotados ou com baixo estoque. Sua principal utilidade é servir como painel administrativo ou base visual para lojas e pequenas empresas consultarem a disponibilidade de produtos de forma ágil.",
      tags: ["HTML", "CSS"],
      imagem: "screenshot.3.png",
      linkDemo: "https://tabela-fixa.vercel.app/",
      linkRepo: "https://github.com/kamillychamsantos-creator/tabela-fixa"
    }
  ],
  skills:[
    {categoria: "Front-End", itens: ["HTML", "CSS", "JavaScript"] },
    {categoria: "Back-End", itens: ["JAVA", "Python", "C++"] },
    {categoria: "Dados", itens: ["MySQL", "SQL Server"] },
    {categoria: "Ferramentas", itens: ["Git", "GitHub", "VS Code", "Vercel", "Canva"] },

],
};

document.addEventListener("DOMContentLoaded", () => {
renderConteudo();
iniciarTema();
iniciarMenuMobile();
iniciarTypingEfeito();
iniciarFiltrosDeProjetos();
iniciarCopiarEmail();
iniciarBotaoTopo();
iniciarLogAnimado();
});

function renderConteudo(){
setText("nav-nome", DADOS.nome);
setText("destaque-nome", DADOS.nome);
setText("texto-status", DADOS.status);
setText("destaque-bio", DADOS.bio);
setText("rodape-nome", DADOS.nome);
setText("rodape-ano", new Date().getFullYear());
document.title = `${DADOS.nome} - Portfólio`;

setText("sobre-paragrafo-1", DADOS.sobre.paragrafo1);
setText("sobre-paragrafo-2", DADOS.sobre.paragrafo2);

const cv = document.getElementById("contato-curriculo");
if (cv) cv.href = DADOS.curriculoUrl;

const tl = document.getElementById("sobre-linha-tempo");
tl.innerHTML = DADOS.sobre.timeline.map(item => `
    <li>
        <span class="linha-data"> ${item.data}</span>
        <span class="linha-texto">${item.texto}</span>
    </li>
 `).join("");

 const socialsHtml = DADOS.redes.map( r => `<li> <a href="${r.url}" target="_blank" rel="noopener"> ${r.nome} </a> </li>`).join("");
 document.getElementById("destaque-redes").innerHTML = socialsHtml;
 document.getElementById("contato-redes").innerHTML = socialsHtml;

 const timeline = document.getElementById("projetos-linha-tempo");
 timeline.innerHTML = DADOS.projetos.map((p, i) => `
    <article class="projeto" data-tags="${p.tags.join(",").toLowerCase()}">
        <div class="projeto__versao">${p.versao}</div>
        <div class="projeto__info">
            <h3 class="projeto__titulo">${p.titulo}</h3>
            <p class="projeto__meta">${p.data}</p>
            <p class="projeto__descricao">${p.descricao}</p>
            <div class="projeto__tags">
                ${p.tags.map(t => `<span class="etiqueta">${t}</span>`).join("")}
            </div>
            <div class="projeto__links">
                ${p.linkDemo ? `<a href="${p.linkDemo}" target="_blank" rel="noopener"> Ver demo -> </a>` : ""}
                ${p.linkRepo ? `<a href="${p.linkRepo}" target="_blank" rel="noopener"> Código -> </a>` : ""}
            </div>
        </div>
        <div class="projeto__miniatura">
            ${p.imagem ? `<img src="${p.imagem}" alt="Captura de tela de ${p.titulo}">` : `<span> screenshot do projeto</span>`}
        </div>
    </article>
`).join("");

 const tags = new Set();
 DADOS.projetos.forEach(p => p.tags.forEach(t => tags.add(t)));
 const filters = document.getElementById("projetos-filtros");
 filters.innerHTML = `<button class="filtro-botao esta-ativo" data-filter="todos">todos</button>`+
    [...tags].map(t => `<button class="filtro-botao" data-filter="${t.toLowerCase()}">${t}</button>`).join("");

const skillsWrap = document.getElementById("habilidades-grupos");
skillsWrap.innerHTML = DADOS.skills.map(g => `
    <div class="habilidade-grupo">
        <h3>${g.categoria}</h3>
        <div class="habilidade-grupo__tags">
           ${g.itens.map(i => `<span class="habilidade-etiqueta">${i}</span>`).join("")}
        </div>
    </div>
`).join("");
}

function setText(id, value){
const el = document.getElementById(id);
if (el) el.textContent = value;
}

function iniciarTema(){
const btn = document.getElementById("alternar-tema");
const salvo = localStorage.getItem("portfolio-theme")
if (salvo) document.documentElement.setAttribute("data-theme", salvo);

btn.addEventListener("click", () => {
    const atual = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    const novo = atual === "light" ? "dark" : "light";
    if (novo === "dark"){
        document.documentElement.removeAttribute("data-theme");
    }else {
        document.documentElement.setAttribute("data-theme", "light");
    }
    localStorage.setItem("portfolio-theme", novo);
});
}
function iniciarMenuMobile(){
const burger = document.getElementById("menu-hamburguer");
const links = document.getElementById("menu-links");

burger.addEventListener("click", () => {
    const aberto = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-expanded", String(!aberto));
    links.classList.toggle("esta-aberto");
});

links.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
        burger.setAttribute("aria-expanded", "false");
        links.classList.remove("esta-aberto");
    });
});
} 
function iniciarTypingEfeito(){
const el = document.getElementById("texto-cargo");
const frases = DADOS.papel;
let fraseIdx = 0, charIdx = 0, apagando = false;

function tick(){
    const frase = frases[fraseIdx];

    if (!apagando){
        el.textContent = frase.slice(0, charIdx + 1);
        charIdx++;
        if (charIdx === frase.length){
            apagando = true;
            setTimeout(tick, 1500);
            return;
        }
    }else {
        el.textContent = frase.slice(0, charIdx -1);
        charIdx--;
        if (charIdx === 0){
            apagando = false;
            fraseIdx = (fraseIdx + 1) % frases.length;
        }
    }
    setTimeout(tick, apagando ? 35 : 65);
}
tick();
}
function iniciarFiltrosDeProjetos(){
const chips = document.querySelectorAll(".filtro-botao");
const projetos = document.querySelectorAll(".projeto");

chips.forEach(chip => {
    chip.addEventListener("click", () => {
        chips.forEach(c => c.classList.remove("esta-ativo"));
        chip.classList.add("esta-ativo");
        const filtro = chip.dataset.filter;

        projetos.forEach(p => {
            const tags = p.dataset.tags.split(",");
            const mostra = filtro === "todos" || tags.includes(filtro);
            p.classList.toggle("esta-oculto", !mostra);
        });
    });
});
}
function iniciarCopiarEmail(){
const btn = document.getElementById("copiar-email");
const label = document.getElementById("copiar-email-texto");

btn.addEventListener("click", async () => {
    try{
        await navigator.clipboard.writeText(DADOS.email);
        label.textContent = " E-mail copiado!";
    }catch(e){
        label.textContent = DADOS.email;
    }
    setTimeout(() => label.textContent = "Copiar e-mail", 2200);
 });
}
function iniciarBotaoTopo(){
    const btn = document.getElementById("voltar-topo");
    btn.addEventListener("click", () => {
        window.scrollTo({top:0, behavior: "smooth"});
});
} 
function iniciarLogAnimado(){
    const linhas = DADOS.projetos.slice(-3).map(p => `deploy ${p.titulo.toLowerCase().replace(/\s+/g,"-")} ${p.versao} ok`);
    const ids = ["linha-log-1", "linha-log-2", "linha-log-3"];

    ids.forEach((id, i) => {
        const el = document.getElementById(id);
        if (!el || !linhas[i]) return;
        setTimeout(() => {el.textContent = linhas[i]; }, 900 + i * 450);
});
}