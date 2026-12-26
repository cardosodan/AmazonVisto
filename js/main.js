/* ==========================================================================
   AMAZON VISTO: JAVASCRIPT
   ==========================================================================
   JS puro, sem dependências. Cada responsabilidade numa função separada:
   se uma falhar, o resto do site continua funcionando: e nada fica
   escondido sem JS (o conteúdo só é escondido para entrar quando a classe
   "js" está no <html>, que o <head> coloca).
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  ativarMenu();
  ativarEntradas();
  atualizarAnoDoRodape();
  ativarServicos();
  ativarDuvidas();
  ativarContato();
  ativarVideos();
  ativarBotaoFlutuante();
  ativarFotosSuaves();
  acompanharMenosMovimento();
});

const prefereMenosMovimento = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function abrirWhatsApp(numero, texto) {
  window.open(`https://wa.me/${numero}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
}

/* --------------------------------------------------------------------------
   1. MENU (celular)
   O botão "Menu" abre o painel com as seções (e passa a dizer "Fechar") e
   leva o foco ao primeiro link. Aberto, o painel cobre a tela: o resto da
   página fica inerte (o Tab e o leitor de tela não passam por trás dele) e
   não rola. Fecha ao tocar num link, com Esc, ou quando a tela chega a
   1240px, onde os links ficam na barra. Os rótulos vêm do HTML
   (data-rotulo-* e data-texto-fechar), para a versão em espanhol não ficar
   em português.
   -------------------------------------------------------------------------- */
function ativarMenu() {
  const botao = document.getElementById("botaoMenu");
  const painel = document.getElementById("navegacao");
  if (!botao || !painel) return;

  const textoAbrir = botao.textContent;
  const atras = document.querySelectorAll(".pular, #conteudo, .rodape, .flutuante");
  const definir = (aberto) => {
    painel.classList.toggle("e-aberta", aberto);
    botao.setAttribute("aria-expanded", String(aberto));
    botao.setAttribute("aria-label", aberto ? botao.dataset.rotuloFechar : botao.dataset.rotuloAbrir);
    botao.textContent = aberto ? botao.dataset.textoFechar || textoAbrir : textoAbrir;
    atras.forEach((parte) => (parte.inert = aberto));
    document.documentElement.classList.toggle("menu-aberto", aberto);
  };

  botao.addEventListener("click", () => {
    const abrir = !painel.classList.contains("e-aberta");
    definir(abrir);
    if (abrir) painel.querySelector("a")?.focus();
  });
  painel.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => definir(false)));
  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && painel.classList.contains("e-aberta")) {
      definir(false);
      botao.focus();
    }
  });
  const largo = window.matchMedia("(min-width: 1240px)");
  if (largo.addEventListener) largo.addEventListener("change", (evento) => evento.matches && definir(false));
}

/* --------------------------------------------------------------------------
   2. ENTRADA AO ROLAR
   Cada ".entrada" sobe e aparece uma vez quando entra na tela; dentro da
   mesma seção, as partes entram em cascata (75ms entre uma e outra).
   -------------------------------------------------------------------------- */
function ativarEntradas() {
  const elementos = document.querySelectorAll(".entrada");
  if (!elementos.length) return;

  if (prefereMenosMovimento() || !("IntersectionObserver" in window)) {
    elementos.forEach((el) => el.classList.add("entrou"));
    return;
  }

  document.querySelectorAll("section, footer").forEach((secao) => {
    secao.querySelectorAll(".entrada").forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i * 0.075, 0.45)}s`;
    });
  });

  const observador = new IntersectionObserver(
    (entradas, obs) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        entrada.target.classList.add("entrou");
        obs.unobserve(entrada.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  elementos.forEach((el) => observador.observe(el));
}

/* --------------------------------------------------------------------------
   3. ANO NO RODAPÉ
   -------------------------------------------------------------------------- */
function atualizarAnoDoRodape() {
  const ano = document.getElementById("anoAtual");
  if (ano) ano.textContent = new Date().getFullYear();
}

/* --------------------------------------------------------------------------
   4. SERVIÇOS: A LISTA ABRE A FICHA
   Cada linha da lista é um link para a ficha do serviço (#visto-americano).
   Com JS, só a ficha escolhida aparece. A lista fica grudada enquanto a
   ficha passa; se o começo da ficha nova ficou para cima da tela, a página
   volta até ele. Links do rodapé e o endereço na barra (#visto-canadense)
   abrem a ficha certa.
   -------------------------------------------------------------------------- */
function ativarServicos() {
  const fichas = Array.from(document.querySelectorAll(".ficha"));
  if (!fichas.length) return;
  const linhas = Array.from(document.querySelectorAll(".servico[data-servico]"));

  const abrir = (id, { animar = true, rolar = false } = {}) => {
    const alvo = fichas.find((f) => f.id === id) || fichas[0];
    fichas.forEach((f) => {
      f.classList.toggle("e-aberta", f === alvo);
      f.classList.remove("trocando");
    });
    if (animar && !prefereMenosMovimento()) {
      void alvo.offsetWidth; // reinicia a animação
      alvo.classList.add("trocando");
    }
    linhas.forEach((l) => l.setAttribute("aria-current", String(l.dataset.servico === alvo.id)));
    // A folga no topo: a barra (scroll-padding da página) e a lista grudada
    // (scroll-margin da ficha).
    const folga =
      (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0) +
      (parseFloat(getComputedStyle(alvo).scrollMarginTop) || 0);
    if (rolar && alvo.getBoundingClientRect().top < folga - 4) {
      alvo.scrollIntoView({ behavior: prefereMenosMovimento() ? "auto" : "smooth", block: "start" });
    }
    return alvo;
  };

  const doEndereco = () => location.hash.slice(1);
  abrir(doEndereco(), { animar: false });

  linhas.forEach((linha) => {
    linha.addEventListener("click", (evento) => {
      evento.preventDefault();
      const alvo = abrir(linha.dataset.servico, { rolar: true });
      history.replaceState(null, "", `#${alvo.id}`);
    });
  });

  window.addEventListener("hashchange", () => {
    if (fichas.some((f) => f.id === doEndereco())) abrir(doEndereco(), { rolar: true });
  });
}

/* --------------------------------------------------------------------------
   5. DÚVIDAS
   Tocar numa pergunta abre a resposta, uma por vez; a primeira começa
   aberta. Sem JS, todas aparecem.
   -------------------------------------------------------------------------- */
function ativarDuvidas() {
  const abas = Array.from(document.querySelectorAll(".pergunta__botao"));
  if (!abas.length) return;

  // As respostas fechadas ficam "until-found": o Ctrl+F do navegador acha o
  // texto delas e abre a pergunta certa (onde o navegador não conhece o
  // valor, ficam só escondidas, como antes).
  const definir = (aba) => {
    abas.forEach((a) => {
      const aberta = a === aba;
      a.setAttribute("aria-expanded", String(aberta));
      const resposta = document.getElementById(a.getAttribute("aria-controls"));
      if (resposta) resposta.hidden = aberta ? false : "until-found";
    });
  };

  definir(abas.find((a) => a.getAttribute("aria-expanded") === "true") || abas[0]);
  abas.forEach((aba) => {
    aba.addEventListener("click", () => definir(aba.getAttribute("aria-expanded") === "true" ? null : aba));
    const resposta = document.getElementById(aba.getAttribute("aria-controls"));
    if (resposta) resposta.addEventListener("beforematch", () => definir(aba));
  });
}

/* --------------------------------------------------------------------------
   6. CONTATO
   Enviar monta a mensagem com nome, cidade, serviço e situação (o modelo
   fica no data-modelo do HTML) e abre o WhatsApp.
   -------------------------------------------------------------------------- */
function ativarContato() {
  const formulario = document.getElementById("formulario");
  if (!formulario) return;

  const montar = () => {
    const valor = (nome) => (formulario.elements[nome] ? formulario.elements[nome].value.trim() : "");
    const cidadeDigitada = valor("cidade");
    let texto = formulario.dataset.modelo;
    if (!cidadeDigitada) texto = texto.replace(/,[^,{]*\{cidade\}/, "");
    // Com função no replace, um "$&" ou "$1" digitado no nome entra como
    // texto (com uma string, o replace leria como código de substituição).
    return texto
      .replace("{nome}", () => valor("nome") || "…")
      .replace("{cidade}", () => cidadeDigitada)
      .replace("{servico}", () => valor("servico"))
      .replace("{situacao}", () => valor("situacao"));
  };

  // A mensagem que vai sair fica à vista, e muda enquanto se preenche.
  const previa = document.getElementById("previa");
  const previaTexto = document.getElementById("previaTexto");
  if (previa && previaTexto) {
    const mostrar = () => (previaTexto.textContent = montar());
    previa.hidden = false;
    mostrar();
    formulario.addEventListener("input", mostrar);
  }

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    abrirWhatsApp(formulario.dataset.whatsapp, montar());
  });

  // O envio por e-mail só aparece quando o endereço está no HTML (data-email).
  const porEmail = document.getElementById("enviarEmail");
  if (porEmail && formulario.dataset.email) {
    porEmail.hidden = false;
    porEmail.addEventListener("click", () => {
      if (!formulario.reportValidity()) return;
      location.href = `mailto:${formulario.dataset.email}?subject=${encodeURIComponent(formulario.dataset.assunto)}&body=${encodeURIComponent(montar())}`;
    });
  }
}

/* --------------------------------------------------------------------------
   7. VÍDEO (as nuvens)
   Loop mudo que só toca enquanto está na tela; quem prefere menos movimento
   vê só o quadro parado. O quadro parado (pôster) fica no data-poster e só
   baixa quando a cena está a uma tela e meia de distância, para não pesar
   na abertura da página; sem JS, o <noscript> mostra a mesma imagem.
   -------------------------------------------------------------------------- */
function ativarVideos() {
  const videos = document.querySelectorAll("video[muted]");
  if (!videos.length) return;

  const porPoster = (video) => {
    if (video.dataset.poster && !video.getAttribute("poster")) video.poster = video.dataset.poster;
  };
  if (!("IntersectionObserver" in window)) {
    videos.forEach(porPoster);
    return;
  }
  const perto = new IntersectionObserver(
    (entradas, obs) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        porPoster(entrada.target);
        obs.unobserve(entrada.target);
      });
    },
    { rootMargin: "150% 0px" }
  );
  videos.forEach((video) => perto.observe(video));
  if (prefereMenosMovimento()) return;

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        const video = entrada.target;
        if (entrada.isIntersecting) {
          video.preload = "auto";
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    },
    { threshold: 0.15 }
  );
  videos.forEach((v) => {
    v.muted = true;
    observador.observe(v);
  });
}

/* --------------------------------------------------------------------------
   8. BOTÃO FLUTUANTE DE WHATSAPP
   Escondido enquanto está na tela uma parte que já tem o próprio enviar (a
   capa e o contato), na faixa do céu e no
   rodapé, para não cobrir os botões nem os textos de lá.
   -------------------------------------------------------------------------- */
function ativarBotaoFlutuante() {
  const botao = document.querySelector(".flutuante");
  const partes = Array.from(document.querySelectorAll(".capa, .ceu, .contato, .rodape"));
  if (!botao || !partes.length || !("IntersectionObserver" in window)) return;

  const visiveis = new Set();
  botao.classList.add("e-escondido");
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => (entrada.isIntersecting ? visiveis.add(entrada.target) : visiveis.delete(entrada.target)));
      botao.classList.toggle("e-escondido", visiveis.size > 0);
    },
    { rootMargin: "0px 0px -35% 0px" }
  );
  partes.forEach((parte) => observador.observe(parte));
}

/* --------------------------------------------------------------------------
   9. FOTOS QUE CARREGAM DEPOIS
   As fotos com loading="lazy" chegam num fade. A classe "fotos-suaves" só
   entra aqui, então se este arquivo não carregar nenhuma foto fica escondida.
   -------------------------------------------------------------------------- */
function ativarFotosSuaves() {
  const fotos = document.querySelectorAll('img[loading="lazy"]');
  if (!fotos.length || prefereMenosMovimento()) return;

  document.documentElement.classList.add("fotos-suaves");
  fotos.forEach((foto) => {
    const marcar = () => foto.classList.add("carregou");
    if (foto.complete) marcar();
    else {
      foto.addEventListener("load", marcar, { once: true });
      foto.addEventListener("error", marcar, { once: true });
    }
  });
}

/* --------------------------------------------------------------------------
   10. "REDUZIR MOVIMENTO" LIGADO NO MEIO DA VISITA
   O CSS já zera as animações; aqui, o que dependia de JS para de se mexer:
   o que ainda ia entrar aparece e o vídeo para. O resto das funções
   consulta a preferência a cada vez.
   -------------------------------------------------------------------------- */
function acompanharMenosMovimento() {
  const consulta = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!consulta.addEventListener) return;
  consulta.addEventListener("change", () => {
    if (!consulta.matches) return;
    document.querySelectorAll(".entrada").forEach((el) => el.classList.add("entrou"));
    document.querySelectorAll("video[muted]").forEach((video) => video.pause());
    document.documentElement.classList.remove("fotos-suaves");
  });
}
