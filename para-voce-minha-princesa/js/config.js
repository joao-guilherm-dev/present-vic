/* ==========================================================================
   CONFIG.JS — 💜 EDITE SOMENTE ESTE ARQUIVO PARA PERSONALIZAR O SITE 💜
   --------------------------------------------------------------------------
   Tudo o que aparece no site (nomes, datas, textos, fotos e músicas) vem
   daqui. Você não precisa mexer no HTML, CSS ou main.js.

   📸 FOTOS: coloque seus arquivos em  assets/fotos/  e troque os links do
      Unsplash por caminhos locais, ex.:  "assets/fotos/primeiro-encontro.jpg"
   🎵 MÚSICAS: coloque os MP3 em  assets/  com os nomes abaixo (ou mude os
      caminhos em "musicas").
   ========================================================================== */

const CONFIG = {
  /* ---------------------------------------------------------------- Nomes */
  nomeDela: "Minha Princesa",
  seuNome: "João Guilherme",

  /* ------------------------------------------- Data em que vocês começaram
     Formato: "DD/MM/AAAA". A hora é opcional ("HH:MM") e deixa o contador
     dos segundos ainda mais exato.                                          */
  dataInicio: "10/07/2026",
  horaInicio: "20:00",

  /* ------------------------------------------------------- Tela de entrada */
  intro: {
    sobrescrito: "Uma surpresa feita com amor",
    botao: "Abrir pra você, princesa", // texto do botão principal
  },

  /* ------------------------------------------------------------ Hero/topo */
  hero: {
    foto: "assets/fotos/topo.jpg", // ← a foto mais bonita de vocês dois
    frase: "Cada segundo ao seu lado virou a minha parte favorita da vida.",
    rotuloContador: "Juntos há",
  },

  /* ------------------------------------------------------------- Músicas
     A primeira começa a tocar quando ela abre o site.
     A capa é opcional (pode ser uma foto de vocês, ex.: "assets/fotos/topo.jpg"). */
  musicas: [
    { arquivo: "assets/musica1.mp3", titulo: "Heaven Can Wait", artista: "Michael Jackson", capa: "" },
    { arquivo: "assets/musica2.mp3", titulo: "Japanese Denim", artista: "Daniel Caesar", capa: "" },
    { arquivo: "assets/musica3.mp3", titulo: "Yebba's Heartbreak", artista: "Drake & Yebba", capa: "" },
  ],

  /* ------------------------------------------------ Galeria (polaroids)
     "legenda" aparece ao tocar (celular) ou passar o mouse (PC).
     "data" é o texto escrito embaixo da polaroid (deixe "" para ficar em branco).
     Adicione ou remova quantas fotos quiser.                               */
  galeria: [
    { foto: "assets/fotos/marco-1.jpg", legenda: "Eu e você ♡", data: "" },
    { foto: "assets/fotos/marco-2.jpg", legenda: "Nós dois, sempre", data: "" },
    { foto: "assets/fotos/marco-3.jpg", legenda: "Meu lugar favorito", data: "" },
    { foto: "assets/fotos/marco-4.jpg", legenda: "Te amo daqui até a lua", data: "" },
    { foto: "assets/fotos/marco-5.jpg", legenda: "Você é meu sorriso", data: "" },
    { foto: "assets/fotos/galeria-1.jpg", legenda: "Juntinhos", data: "" },
    { foto: "assets/fotos/galeria-2.jpg", legenda: "A gente se amando", data: "" },
    { foto: "assets/fotos/galeria-3.jpg", legenda: "Meu par perfeito", data: "" },
    { foto: "assets/fotos/galeria-4.jpg", legenda: "Pra sempre nós", data: "" },
    { foto: "assets/fotos/galeria-5.jpg", legenda: "Minha pessoa favorita", data: "" },
    { foto: "assets/fotos/galeria-6.jpg", legenda: "Amor do nosso jeitinho", data: "" },
  ],

  /* ---------------------------------------------------------- A carta */
  carta: {
    saudacao: "Meu amor,",
    paragrafos: [
      "Às vezes eu fico pensando em como é bom ter você na minha vida. Você chegou e, de alguma forma, tornou meus dias mais especiais. Eu amo seu jeito, suas manias, seu sorriso, sua personalidade e até aqueles pequenos detalhes que talvez você nem perceba, mas que fazem você ser tão única para mim. Amo o fato de podermos ser nós mesmos um com o outro, sem precisar mudar nossa essência.",
      "Quero que você saiba que não importa quantos dias passem, eu continuo escolhendo você. Quero estar ao seu lado nos dias bons, nos difíceis, nas conquistas e nos momentos em que tudo parecer complicado. Quero construir uma história com você, realizar nossos sonhos, compartilhar nossas conquistas e, quem sabe, um dia olhar para trás e perceber que conseguimos construir tudo aquilo que imaginávamos juntos.",
      "Eu te amo não apenas pelo que você é, mas também por quem eu me torno quando estou com você. Obrigado por existir, por compartilhar sua vida comigo e por me permitir fazer parte da sua. Se eu pudesse escolher novamente, escolheria você em todas as vezes. ❤️",
    ],
    assinatura: "Para sempre seu,",
  },

  /* ----------------------------------------- Motivos pelos quais te amo
     Cada item vira um card que gira ao ser tocado.                          */
  motivos: [
    { frente: "Motivo nº 1", verso: "Porque seu jeitinho faz tudo ficar mais bonito." },
    { frente: "Motivo nº 2", verso: "Porque até os momentos simples são especiais com você." },
    { frente: "Motivo nº 3", verso: "Porque posso ser eu mesmo quando estou ao seu lado." },
    { frente: "Motivo nº 4", verso: "Porque seu sorriso consegue melhorar meus dias." },
    { frente: "Motivo nº 5", verso: "Porque você me faz querer construir um futuro juntos." },
    { frente: "Motivo nº 6", verso: "Porque, entre tantas pessoas, meu coração escolheu você." },
  ],

  /* ------------------------------------------------------ Surpresa final */
  final: {
    chamada: "Ainda tem uma última coisa…",
    botao: "Toque aqui",
    titulo: "Eu te amo",
    mensagem: "Isso é só o começo. Obrigado por cada dia desde aquele 10 de julho. Que venham muitos cinemas, muitas cestas e uma vida inteira de nós dois.",
  },
};
