// Gera es.html (versão em espanhol) a partir do index.html.
//
// Uso (na pasta do projeto):  node scripts/gerar-es.mjs
//
// Rode de novo sempre que mudar o index.html; assim as duas versões nunca
// saem de sincronia. Se aparecer um texto novo em português, adicione o par
// [português, espanhol] na lista TEXTOS abaixo. No fim, o script avisa as
// traduções que não acharam o texto e os trechos que ainda parecem
// português no es.html.
import { readFileSync, writeFileSync } from "node:fs";

const raiz = new URL("..", import.meta.url);
let h = readFileSync(new URL("index.html", raiz), "utf8");
const nl = h.includes("\r\n") ? "\r\n" : "\n";
h = h.replace(/\r\n/g, "\n");

// Os dados para o Google (JSON-LD) ficam só na versão em português, que é
// a página principal; a versão em espanhol aponta para ela pelo hreflang.
h = h.replace(/\n  <!-- Dados para o Google[\s\S]*?<\/script>/, "");

// --------------------------------------------------------------------------
// Nomes dos serviços dentro das mensagens prontas do WhatsApp. Os mais
// longos primeiro, para "Intercâmbio" não pegar antes do nome completo.
// --------------------------------------------------------------------------
const SERVICOS = [
  ["Intercâmbio: Estudo e Trabalho", "Intercambio: Estudio y Trabajo"],
  ["Passaporte Brasileiro", "Pasaporte Brasileño"],
  ["Visto Americano", "Visa Americana"],
  ["Visto Canadense", "Visa Canadiense"],
  ["Visto Chinês", "Visa China"],
  ["Visto Peruano", "Visa Peruana"],
  ["Intercâmbio", "Intercambio"],
];

// --------------------------------------------------------------------------
// Links de WhatsApp com mensagem: na versão em espanhol todos vão para o
// número do Peru (+51), com a mensagem traduzida.
// --------------------------------------------------------------------------
const WHATSAPP_PT = "5592981265897";
const WHATSAPP_ES = "51939125188";

function traduzirMensagem(pt) {
  let m = pt;
  for (const [a, b] of SERVICOS) m = m.split(a).join(b);
  const mapa = [
    ["Olá! Vim pelo site e gostaria de mais informações sobre visto.", "¡Hola! Vengo del sitio web y me gustaría más información sobre visas."],
    ["Olá! Vim pelo site e quero fazer a consulta inicial gratuita.", "¡Hola! Vengo del sitio web y quiero hacer la consulta inicial gratuita."],
    ["Olá! Vim pelo site e tenho uma dúvida.", "¡Hola! Vengo del sitio web y tengo una duda."],
  ];
  for (const [a, b] of mapa) if (m === a) return b;
  const r = m.match(/^Olá! Vim pelo site e gostaria de mais informações sobre (.+)\.$/);
  if (r) return `¡Hola! Vengo del sitio web y me gustaría más información sobre ${r[1]}.`;
  throw new Error(`Mensagem de WhatsApp sem tradução: "${pt}"`);
}

h = h.replace(new RegExp(`https://wa\\.me/${WHATSAPP_PT}\\?text=([^"]+)`, "g"), (m, texto) => {
  const es = traduzirMensagem(decodeURIComponent(texto));
  return `https://wa.me/${WHATSAPP_ES}?text=${encodeURIComponent(es)}`;
});

// --------------------------------------------------------------------------
// Trocas de estrutura (atributos, idioma, números dos formulários).
// --------------------------------------------------------------------------
const ESTRUTURA = [
  [`<html lang="pt-BR">`, `<html lang="es">`],
  [`<meta property="og:locale" content="pt_BR" />`, `<meta property="og:locale" content="es_LA" />`],
  [`<meta property="og:url" content="https://cardosodan.github.io/AmazonVisto/" />`, `<meta property="og:url" content="https://cardosodan.github.io/AmazonVisto/es.html" />`],
  [`<meta property="og:locale:alternate" content="es_LA" />`, `<meta property="og:locale:alternate" content="pt_BR" />`],
  [`<link rel="canonical" href="https://cardosodan.github.io/AmazonVisto/" />`, `<link rel="canonical" href="https://cardosodan.github.io/AmazonVisto/es.html" />`],
  // O seletor de idioma, na barra e no rodapé, passa a levar ao português.
  [
    `<a class="barra__idioma" href="es.html" hreflang="es" lang="es">Español</a>`,
    `<a class="barra__idioma" href="index.html" hreflang="pt-BR" lang="pt-BR">Português</a>`,
  ],
  [
    `<li><a href="es.html" hreflang="es" lang="es">Versión en español</a></li>`,
    `<li><a href="index.html" hreflang="pt-BR" lang="pt-BR">Versão em português</a></li>`,
  ],
  // Os formulários (conversa da capa e cartão de embarque) enviam para o
  // número do Peru.
  [`action="https://wa.me/${WHATSAPP_PT}"`, `action="https://wa.me/${WHATSAPP_ES}"`],
  [`data-whatsapp="${WHATSAPP_PT}"`, `data-whatsapp="${WHATSAPP_ES}"`],
  [`data-rotulo-abrir="Abrir menu"`, `data-rotulo-abrir="Abrir menú"`],
  [`data-rotulo-fechar="Fechar menu"`, `data-rotulo-fechar="Cerrar menú"`],
  [`data-texto-fechar="Fechar"`, `data-texto-fechar="Cerrar"`],
  [`aria-label="Navegação principal"`, `aria-label="Navegación principal"`],
  [`aria-label="Falar no WhatsApp"`, `aria-label="Hablar por WhatsApp"`],
  [`aria-label="Escolha o seu caso"`, `aria-label="Elige tu caso"`],
  [`<nav aria-label="Serviços">`, `<nav aria-label="Servicios">`],
  [`<nav aria-label="A empresa">`, `<nav aria-label="La empresa">`],
  [`<strong>R$ TROCAR</strong>`, `<strong>TROCAR</strong>`],
];

// --------------------------------------------------------------------------
// Textos. Espaços no português casam com qualquer quebra de linha ou
// indentação do HTML, então dá para colar o texto "corrido". Frases que
// CONTÊM trechos menores da lista vêm antes deles.
// --------------------------------------------------------------------------
const TEXTOS = [
  // Textos da revisão de confiança (vêm antes: contêm trechos menores).
  ["Amazon Visto | Assessoria de visto americano em Manaus", "Amazon Visto | Asesoría de visa americana en Manaus y en línea"],
  ["Assessoria de visto americano, canadense e de outros países, passaporte e intercâmbio. Sala no Centro de Manaus e atendimento online. Primeira análise gratuita.", "Asesoría de visa americana, canadiense y de otros países, pasaporte e intercambio. Oficina en el Centro de Manaus y atención en línea en español. Primer análisis gratuito."],
  ["Amazon Visto | Assessoria de vistos em Manaus", "Amazon Visto | Asesoría de visas en Manaus y en línea"],
  ["Do formulário à entrevista, a gente cuida do seu visto. Primeira análise gratuita, pelo WhatsApp.", "Del formulario a la entrevista, nos encargamos de tu visa. Primer análisis gratuito, por WhatsApp."],
  ["Assessoria de vistos, passaporte e intercâmbio. Empresa do Ano 2025 e Empresa Destaque 2026, com sala no Centro de Manaus e atendimento online para todo o país.", "Asesoría de visas, pasaporte e intercambio. Empresa del Año 2025 y Empresa Destacada 2026, con oficina en el Centro de Manaus y atención en línea para Brasil y América Latina."],
  ["<a href=\"#como-funciona\">Como funciona</a>", "<a href=\"#como-funciona\">Cómo funciona</a>"],
  ["Do formulário à entrevista, a gente cuida do seu visto", "Del formulario a la entrevista, nos encargamos de tu visa"],
  ["Assessoria de visto americano, canadense e de outros países, passaporte e intercâmbio, em Manaus e online para todo o Brasil.", "Asesoría de visa americana, canadiense y de otros países, pasaporte e intercambio, en Manaus y en línea para toda América Latina."],
  ["<dt>Primeira análise</dt><dd>Gratuita</dd>", "<dt>Primer análisis</dt><dd>Gratuito</dd>"],
  ["<dd>Sala no Centro de Manaus</dd>", "<dd>En línea y en Manaus</dd>"],
  ["data-aberto=\"Em horário de atendimento\"", "data-aberto=\"En horario de atención\""],
  ["Uma empresa de Manaus, com sala no Centro", "Una empresa de Manaus, con oficina en el Centro"],
  ["A Amazon Visto cuida de visto, passaporte e intercâmbio para quem quer viajar, estudar ou trabalhar fora. Você pode sentar com a gente na Rua Costa Azevedo ou resolver tudo online, de onde estiver.", "Amazon Visto se encarga de visas, pasaporte e intercambio para quien quiere viajar, estudiar o trabajar en el exterior. Puedes sentarte con nosotros en la Rua Costa Azevedo o resolver todo en línea, desde donde estés."],
  ["Com quem você fala", "Con quién hablas"],
  ["Com a nossa equipe, no mesmo WhatsApp, do primeiro contato ao passaporte de volta. Em português ou español.", "Con nuestro equipo, en el mismo WhatsApp, del primer contacto al pasaporte de vuelta. En español o portugués."],
  ["<li>TROCAR: nome e função</li>", "<li>TROCAR: nombre y cargo</li>"],
  ["Já ajudamos milhares de clientes, e mais de <strong>55 mil pessoas</strong> acompanham a gente no <a", "Ya ayudamos a miles de clientes, y más de <strong>55 mil personas</strong> nos siguen en <a"],
  ["A sala da Amazon Visto: mesa de atendimento e janela para o Centro de Manaus e o Rio Negro", "La oficina de Amazon Visto: mesa de atención y ventana al Centro de Manaus y al Río Negro"],
  ["A nossa sala no Centro, com o Rio Negro na janela.", "Nuestra oficina en el Centro, con el Río Negro en la ventana."],
  ["Escolha o destino e veja o que está incluso, e também quando você nem precisa de visto.", "Elige el destino y mira qué incluye, y también cuándo ni siquiera necesitas visa."],
  ["A Estátua da Liberdade, em Nova York, ao anoitecer", "La Estatua de la Libertad, en Nueva York, al anochecer"],
  ["<strong>Já tem visto americano válido, ou teve visto canadense nos últimos 10 anos?</strong> Indo de avião, a autorização eletrônica (eTA) pode bastar. A gente confere antes.", "<strong>¿Tienes visa americana vigente, o tuviste visa canadiense en los últimos 10 años?</strong> Según tu nacionalidad, viajando en avión puede bastar la autorización electrónica (eTA). Lo revisamos antes."],
  ["<strong>Vai ficar até 30 dias?</strong> Com passaporte brasileiro, você não precisa de visto para turismo, negócios ou visita à família. A regra vale até 31 de dezembro de 2028.", "<strong>¿Te quedas hasta 30 días?</strong> Con pasaporte brasileño no necesitas visa para turismo, negocios o visita familiar. La regla vale hasta el 31 de diciembre de 2028. Con otro pasaporte, lo revisamos contigo."],
  ["<strong>Vai a passeio?</strong> Brasileiro entra no Peru sem visto, com passaporte ou RG em bom estado. O visto é para outros casos, e a gente diz qual é o seu.", "<strong>¿Vas de paseo?</strong> Los brasileños entran a Perú sin visa, con pasaporte o documento de identidad en buen estado. La visa es para otros casos, y te decimos cuál es el tuyo."],
  ["Para quem vai ficar mais de 30 dias na China, a turismo ou a negócios.", "Para quien va a quedarse más de 30 días en China, por turismo o negocios."],
  ["Visto chinês: mais de 30 dias", "Visa china: más de 30 días"],
  ["Para quem precisa de visto para entrar no Peru, com atendimento em português e español.", "Para quien necesita visa para entrar a Perú, con atención en portugués y español."],
  ["Emissão e renovação: a gente agenda na Polícia Federal e diz o que levar no dia.", "Emisión y renovación: agendamos en la Policía Federal y te decimos qué llevar ese día."],
  ["class=\"entrada\">Como funciona</h2>", "class=\"entrada\">Cómo funciona</h2>"],
  ["São quatro etapas. Em todas, você sabe qual é a sua parte e qual é a nossa.", "Son cuatro etapas. En todas sabes cuál es tu parte y cuál es la nuestra."],
  ["Conte o seu caso", "Cuéntanos tu caso"],
  ["Junte os documentos", "Reúne los documentos"],
  ["Vá à biometria e à entrevista", "Ve a la biometría y a la entrevista"],
  ["Receba a resposta", "Recibe la respuesta"],
  ["<span>Você</span> diz para onde quer ir, quando e se já teve visto.", "<span>Tú</span> nos dices a dónde quieres ir, cuándo y si ya tuviste visa."],
  ["<span>A gente</span> analisa o caso de graça e diz qual visto serve, ou se você nem precisa de um.", "<span>Nosotros</span> analizamos el caso gratis y te decimos qué visa te sirve, o si ni siquiera la necesitas."],
  ["<span>Você</span> separa o que está na lista, no seu tempo.", "<span>Tú</span> juntas lo que está en la lista, a tu ritmo."],
  ["<span>A gente</span> monta a lista do seu caso e preenche o formulário com você.", "<span>Nosotros</span> armamos la lista de tu caso y llenamos el formulario contigo."],
  ["<span>Você</span> comparece no dia, quando o consulado pede.", "<span>Tú</span> asistes ese día, cuando el consulado lo pide."],
  ["<span>A gente</span> cuida dos agendamentos e prepara você antes de ir.", "<span>Nosotros</span> agendamos las citas y te preparamos antes de ir."],
  ["<span>Você</span> espera a decisão, que é sempre do consulado.", "<span>Tú</span> esperas la decisión, que es siempre del consulado."],
  ["<span>A gente</span> acompanha o pedido e avisa cada novidade pelo WhatsApp.", "<span>Nosotros</span> seguimos la solicitud y te avisamos cada novedad por WhatsApp."],
  ["Começar pela análise gratuita", "Empezar por el análisis gratuito"],
  ["O consulado é longe.<br />A gente é daqui.", "El consulado queda lejos.<br />Nosotros, cerca."],
  ["Manaus não faz entrevista de visto americano. Para quem mora aqui, é passagem, hotel e dia de trabalho, e um erro no formulário pode custar outra viagem. Por isso o preparo acontece antes, aqui perto.", "En Manaus no hay entrevistas de visa americana. Para quien vive aquí son pasajes, hotel y días de trabajo, y un error en el formulario puede costar otro viaje. Por eso la preparación se hace antes, aquí cerca."],
  ["Sem sair de Manaus", "Sin salir de Manaus"],
  ["Formulário DS-&#8288;160 preenchido com você", "Formulario DS-&#8288;160 llenado contigo"],
  ["Documentos conferidos", "Documentos revisados"],
  ["Taxa explicada e datas agendadas", "Tasa explicada y citas agendadas"],
  ["Preparo para a entrevista", "Preparación para la entrevista"],
  ["Só o que exige viagem", "Solo lo que exige viaje"],
  ["Fotos e digitais no CASV</li>", "Fotos y huellas en el CASV</li>"],
  ["Entrevista com o cônsul", "Entrevista con el cónsul"],
  ["Mapa do Brasil com as rotas de Manaus para Brasília, São Paulo, Rio de Janeiro, Recife e Porto Alegre", "Mapa de Brasil con las rutas de Manaus a Brasilia, São Paulo, Río de Janeiro, Recife y Porto Alegre"],
  [">Brasília</text>", ">Brasilia</text>"],
  [">Rio de Janeiro</text>", ">Río de Janeiro</text>"],
  ["As cinco cidades com entrevista de visto americano no Brasil. Em Brasília, a gente também atende.", "Las cinco ciudades con entrevista de visa americana en Brasil. En Brasilia también atendemos."],
  [">Dúvidas frequentes</h2>", ">Preguntas frecuentes</h2>"],
  ["Vocês são o consulado?", "¿Ustedes son el consulado?"],
  ["Não. Somos uma empresa privada de assessoria, sem ligação com governos, consulados ou embaixadas. Você também pode fazer o pedido sozinho, pelos sites oficiais. A gente cuida disso com você para evitar erro e retrabalho.", "No. Somos una empresa privada de asesoría, sin vínculo con gobiernos, consulados o embajadas. También puedes hacer la solicitud por tu cuenta, en los sitios oficiales. Nosotros te acompañamos para evitar errores y repeticiones."],
  ["Preciso viajar para fazer a entrevista?", "¿Tengo que viajar para hacer la entrevista?"],
  ["Para o visto americano, quase sempre sim: as entrevistas são em Brasília, São Paulo, Rio de Janeiro, Recife e Porto Alegre. Alguns casos de renovação podem dispensar a entrevista, e a gente confere se é o seu.", "Si vives en Brasil y buscas la visa americana, casi siempre sí: las entrevistas son en Brasilia, São Paulo, Río de Janeiro, Recife y Porto Alegre. Algunas renovaciones pueden no exigir entrevista, y revisamos si es tu caso."],
  ["Onde a gente atende", "Dónde atendemos"],
  ["Também em Brasília-DF e online para todo o Brasil. Em español, para toda a América Latina.", "También en Brasilia-DF y en línea para todo Brasil. En español, para toda América Latina."],
  ["Fale com a gente", "Habla con nosotros"],
  ["Preencha o cartão e a mensagem sai pronta no WhatsApp. A primeira análise é gratuita.", "Llena la tarjeta y el mensaje sale listo en WhatsApp. El primer análisis es gratuito."],
  ["data-assunto=\"Contato pelo site\"", "data-assunto=\"Contacto desde el sitio\""],
  ["<span>Sua mensagem</span>", "<span>Tu mensaje</span>"],
  ["Prefiro enviar por e-mail", "Prefiero enviarlo por correo"],
  ["<span>Endereço</span>", "<span>Dirección</span>"],
  ["<a href=\"privacidade.html\">Privacidade</a>", "<a href=\"privacidade.html\">Privacidad</a>"],
  ["A Amazon Visto é uma empresa privada de assessoria, sem ligação com governos, consulados ou embaixadas. A decisão do visto é sempre do consulado, e as taxas do governo são pagas à parte.", "Amazon Visto es una empresa privada de asesoría, sin vínculo con gobiernos, consulados o embajadas. La decisión de la visa es siempre del consulado, y las tasas del gobierno se pagan aparte."],

  // <head>

  // O recado do cartão-postal (contém frases menores da lista: vem antes).

  // Barra
  ["Pular para o conteúdo", "Saltar al contenido"],
  [`<a href="#servicos">Serviços</a>`, `<a href="#servicos">Servicios</a>`],
  [`<a href="#contato">Contato</a>`, `<a href="#contato">Contacto</a>`],
  [`<a href="#duvidas">Dúvidas</a>`, `<a href="#duvidas">Preguntas</a>`],
  [`<a href="#sobre">Quem somos</a>`, `<a href="#sobre">Quiénes somos</a>`],
  [">Menu</button>", ">Menú</button>"],

  // Capa e conversa
  ["Conversar no WhatsApp", "Conversar por WhatsApp"],
  ["Avião na pista do aeroporto ao entardecer", "Avión en la pista del aeropuerto al atardecer"],
  ["SEU VISTO · VISTO POR NÓS ·", "TU VISA · VISTA POR NOSOTROS ·"],
  ["VISTOS&lt;PASSAPORTE&lt;INTERCAMBIO&lt;&lt;10X&lt;SEM&lt;JUROS", "VISAS&lt;PASAPORTE&lt;INTERCAMBIO&lt;&lt;10&lt;CUOTAS&lt;&lt;&lt;"],
  ["Seg. a sex., das 9h às 18h", "Lun. a vie., de 9 a 18 h"],
  [
    "Olá! Qual visto você quer tirar? A primeira análise é por nossa conta.",
    "¡Hola! ¿Qué visa quieres tramitar? El primer análisis corre por nuestra cuenta.",
  ],
  [">Renovação do americano</button>", ">Renovación de la americana</button>"],
  [">Peru</button>", ">Perú</button>"],
  [
    "Ótimo! No visto americano a gente monta a sua lista de documentos, preenche o formulário com você, cuida dos agendamentos e prepara você para a entrevista.",
    "¡Genial! En la visa americana armamos tu lista de documentos, llenamos el formulario contigo, nos encargamos de las citas y te preparamos para la entrevista.",
  ],
  [
    "Dá para renovar sem complicação. A gente confere o que muda no seu caso e cuida do processo do começo ao fim.",
    "Se puede renovar sin complicaciones. Revisamos qué cambia en tu caso y nos encargamos del trámite de principio a fin.",
  ],
  [
    "No visto canadense a gente organiza o pedido online, os documentos e o agendamento da biometria.",
    "En la visa canadiense organizamos la solicitud en línea, los documentos y la cita de biometría.",
  ],
  [
    "No visto chinês a gente prepara o formulário e os documentos e acompanha o pedido até o passaporte voltar.",
    "En la visa china preparamos el formulario y los documentos y acompañamos la solicitud hasta que el pasaporte vuelva.",
  ],
  [
    "No visto peruano a gente orienta cada documento e acompanha o pedido, em português ou español.",
    "En la visa peruana te orientamos con cada documento y acompañamos la solicitud, en portugués o español.",
  ],
  [
    "No passaporte a gente cuida do agendamento na Polícia Federal e da lista do que levar no dia.",
    "En el pasaporte brasileño nos encargamos de la cita en la Policía Federal y de la lista de lo que hay que llevar ese día.",
  ],
  [
    "No intercâmbio a gente ajuda a escolher o caminho para estudar ou trabalhar fora e cuida do visto.",
    "En el intercambio te ayudamos a elegir el camino para estudiar o trabajar en el exterior y nos encargamos de la visa.",
  ],
  ["Olá! Vim pelo site e quero tirar o visto americano.", "¡Hola! Vengo del sitio web y quiero tramitar la visa americana."],
  ["Olá! Vim pelo site e quero renovar o meu visto americano.", "¡Hola! Vengo del sitio web y quiero renovar mi visa americana."],
  ["Olá! Vim pelo site e quero tirar o visto canadense.", "¡Hola! Vengo del sitio web y quiero tramitar la visa canadiense."],
  ["Olá! Vim pelo site e quero tirar o visto chinês.", "¡Hola! Vengo del sitio web y quiero tramitar la visa china."],
  ["Olá! Vim pelo site e quero tirar o visto peruano.", "¡Hola! Vengo del sitio web y quiero tramitar la visa peruana."],
  ["Olá! Vim pelo site e quero tirar ou renovar o meu passaporte.", "¡Hola! Vengo del sitio web y quiero tramitar o renovar mi pasaporte."],
  ["Olá! Vim pelo site e quero saber sobre intercâmbio.", "¡Hola! Vengo del sitio web y quiero saber sobre intercambio."],
  ["digitando…", "escribiendo…"],
  ["Sua mensagem para a Amazon Visto", "Tu mensaje para Amazon Visto"],
  [
    "Olá! Vim pelo site e gostaria de mais informações sobre visto.",
    "¡Hola! Vengo del sitio web y me gustaría más información sobre visas.",
  ],
  ["Enviar pelo WhatsApp", "Enviar por WhatsApp"],

  // Serviços: ladrilhos e fichas
  ["Para onde você vai?", "¿A dónde vas?"],
  ["Partidas de Manaus", "Salidas de Manaus"],
  ["PERU · AMAZON VISTO · MANAUS ·", "PERÚ · AMAZON VISTO · MANAUS ·"],
  ["BRASIL · PASSAPORTE · MANAUS ·", "BRASIL · PASAPORTE · MANAUS ·"],
  ["INTERCÂMBIO · AMAZON VISTO · MANAUS ·", "INTERCAMBIO · AMAZON VISTO · MANAUS ·"],
  ["V&lt;USAVISTO&lt;AMERICANO&lt;&lt;TURISMO&lt;NEGOCIOS", "V&lt;USAVISA&lt;AMERICANA&lt;&lt;TURISMO&lt;NEGOCIOS"],
  ["V&lt;CANVISTO&lt;CANADENSE&lt;&lt;VISITANTE", "V&lt;CANVISA&lt;CANADIENSE&lt;&lt;VISITANTE"],
  ["V&lt;CHNVISTO&lt;CHINES&lt;&lt;TURISMO&lt;NEGOCIOS", "V&lt;CHNVISA&lt;CHINA&lt;&lt;TURISMO&lt;NEGOCIOS"],
  ["V&lt;PERVISTO&lt;PERUANO&lt;&lt;ENTRADA", "V&lt;PERVISA&lt;PERUANA&lt;&lt;ENTRADA"],
  ["P&lt;BRAPASSAPORTE&lt;BRASILEIRO&lt;&lt;EMISSAO", "P&lt;BRAPASAPORTE&lt;BRASILENO&lt;&lt;EMISION"],
  ["V&lt;&lt;&lt;&lt;INTERCAMBIO&lt;&lt;ESTUDO&lt;TRABALHO", "V&lt;&lt;&lt;&lt;INTERCAMBIO&lt;&lt;ESTUDIO&lt;TRABAJO"],
  ["Visto americano: primeiro e renovação", "Visa americana: primera y renovación"],
  ["Visto canadense de visitante (TRV)", "Visa canadiense de visitante (TRV)"],
  ["Visto peruano: em português ou español", "Visa peruana: en portugués o español"],
  ["Brasileiro: emissão e renovação", "Brasileño: emisión y renovación"],
  [`<span class="destino__nome">Peru</span>`, `<span class="destino__nome">Perú</span>`],
  ["Estudo e trabalho fora do Brasil", "Estudio y trabajo fuera de Brasil"],
  ["Toronto ao entardecer, com a CN Tower", "Toronto al atardecer, con la CN Tower"],
  ["A Grande Muralha da China entre montanhas", "La Gran Muralla China entre montañas"],
  ["Machu Picchu, no Peru, entre as montanhas", "Machu Picchu, en Perú, entre las montañas"],
  ["O Rio de Janeiro visto do alto, com as montanhas ao fundo", "Río de Janeiro visto desde lo alto, con las montañas al fondo"],
  ["Estudantes numa sala de aula", "Estudiantes en un aula"],
  ["Novo visto ou renovação, para turismo ou negócios, preparado com você do começo ao fim.", "Visa nueva o renovación, para turismo o negocios, preparada contigo de principio a fin."],
  ["Visto de turista para o Canadá, com assessoria completa do início ao fim.", "Visa de turista para Canadá, con asesoría completa de principio a fin."],
  ["Orientação completa para quem quer estudar ou trabalhar fora do Brasil.", "Orientación completa para quien quiere estudiar o trabajar fuera de Brasil."],
  ["<dt>Modalidade</dt>", "<dt>Modalidad</dt>"],
  ["<dt>Atendimento</dt>", "<dt>Atención</dt>"],
  ["<dt>Pagamento</dt>", "<dt>Pago</dt>"],
  ["<dd>Até 10x sem juros</dd>", "<dd>Hasta 10 cuotas sin intereses</dd>"],
  ["<dd>Peru</dd>", "<dd>Perú</dd>"],
  ["<dd>À sua escolha</dd>", "<dd>A tu elección</dd>"],
  ["<dd>Turismo e negócios (B1/B2)</dd>", "<dd>Turismo y negocios (B1/B2)</dd>"],
  ["<dd>Visto de visitante (TRV)</dd>", "<dd>Visa de visitante (TRV)</dd>"],
  ["<dd>Turismo (L) e negócios (M)</dd>", "<dd>Turismo (L) y negocios (M)</dd>"],
  ["<dd>Visto de entrada</dd>", "<dd>Visa de entrada</dd>"],
  ["<dd>Estudo e trabalho no exterior</dd>", "<dd>Estudio y trabajo en el exterior</dd>"],
  ["<dd>Online ou presencial</dd>", "<dd>En línea o presencial</dd>"],
  ["<dd>Pelo WhatsApp</dd>", "<dd>Por WhatsApp</dd>"],
  [">Em português ou español<", ">En portugués o español<"],
  [">Emissão e renovação<", ">Emisión y renovación<"],
  ["O caminho, com a gente", "El camino, con nosotros"],
  ["<strong>Formulário DS-160</strong> Preenchemos com você, em português.", "<strong>Formulario DS-160</strong> Lo llenamos contigo, en tu idioma."],
  ["<strong>Taxa consular</strong> Explicamos o valor e como pagar.", "<strong>Tasa consular</strong> Te explicamos el valor y cómo pagarla."],
  ["<strong>Fotos e digitais no CASV</strong> Agendamos e dizemos o que levar.", "<strong>Fotos y huellas en el CASV</strong> Agendamos la cita y te decimos qué llevar."],
  ["<strong>Entrevista no consulado</strong> Preparamos você para o dia.", "<strong>Entrevista en el consulado</strong> Te preparamos para ese día."],
  [">O que está incluso<", ">Qué incluye<"],
  ["Consulta inicial gratuita para entender o seu objetivo", "Consulta inicial gratuita para entender tu objetivo"],
  ["Lista exata de documentos para o seu caso", "Lista exacta de documentos para tu caso"],
  ["Acompanhamento do processo junto ao consulado ou embaixada", "Acompañamiento del trámite ante el consulado o la embajada"],
  ["Acompanhamento de cada etapa da emissão ou renovação", "Acompañamiento de cada etapa de la emisión o renovación"],
  ["Orientação completa para estudar ou trabalhar fora do Brasil", "Orientación completa para estudiar o trabajar fuera de Brasil"],
  ["Atualizações a cada etapa, pelo WhatsApp", "Novedades en cada etapa, por WhatsApp"],
  ["TROCAR: itens específicos deste serviço", "TROCAR: ítems específicos de este servicio"],
  ["A partir de <strong>", "Desde <strong>"],
  ["Conversar sobre o visto americano", "Conversar sobre la visa americana"],
  ["Conversar sobre o visto canadense", "Conversar sobre la visa canadiense"],
  ["Conversar sobre o visto chinês", "Conversar sobre la visa china"],
  ["Conversar sobre o visto peruano", "Conversar sobre la visa peruana"],
  ["Conversar sobre o passaporte", "Conversar sobre el pasaporte"],
  ["Conversar sobre intercâmbio", "Conversar sobre intercambio"],
  [">Passaporte brasileiro<", ">Pasaporte brasileño<"],

  // Provas (a Amazon Visto conta)
  [
    "Fomos <strong>Empresa do Ano em 2025</strong> e <strong>Empresa Destaque em 2026</strong>.",
    "Fuimos <strong>Empresa del Año en 2025</strong> y <strong>Empresa Destacada en 2026</strong>.",
  ],

  // Sobre

  // Dúvidas
  ["Vocês garantem a aprovação do visto?", "¿Garantizan la aprobación de la visa?"],
  [
    "Não, e desconfie de quem garante. A decisão é sempre do consulado ou da embaixada de cada país. O nosso trabalho é montar a documentação certa para o seu caso e acompanhar cada etapa do processo, para você chegar preparado.",
    "No, y desconfía de quien lo garantice. La decisión es siempre del consulado o de la embajada de cada país. Nuestro trabajo es armar la documentación correcta para tu caso y acompañar cada etapa del trámite, para que llegues preparado.",
  ],
  ["A primeira consulta é paga?", "¿La primera consulta tiene costo?"],
  [
    "Não. Você conta o seu objetivo (turismo, estudo ou trabalho) e recebe uma análise inicial sem custo, pelo WhatsApp. Os honorários podem ser parcelados em até 10x sem juros no cartão.",
    "No. Nos cuentas tu objetivo (turismo, estudio o trabajo) y recibes un análisis inicial sin costo, por WhatsApp. Los honorarios se pueden pagar en hasta 10 cuotas sin intereses con tarjeta.",
  ],
  ["em até 10x sem juros no cartão", "en hasta 10 cuotas sin intereses con tarjeta"],
  ["Vocês fazem renovação de visto?", "¿Hacen renovación de visa?"],
  [
    "Sim. No visto americano atendemos tanto o primeiro visto quanto a renovação, para turismo ou negócios.",
    "Sí. En la visa americana atendemos tanto la primera visa como la renovación, para turismo o negocios.",
  ],
  ["A taxa consular está incluída no valor?", "¿La tasa consular está incluida en el precio?"],
  [
    "A taxa consular é cobrada pelo governo de cada país e é separada dos honorários da assessoria. Na consulta inicial explicamos o valor da taxa para o seu visto e como ela é paga.",
    "La tasa consular la cobra el gobierno de cada país y es independiente de los honorarios de la asesoría. En la consulta inicial te explicamos el valor de la tasa para tu visa y cómo se paga.",
  ],
  ["Quanto tempo demora para o visto sair?", "¿Cuánto tarda en salir la visa?"],
  [
    "Depende do tipo de visto e da agenda de cada consulado, que muda ao longo do ano. Na consulta inicial passamos a estimativa atualizada para o seu caso.",
    "Depende del tipo de visa y de la agenda de cada consulado, que cambia a lo largo del año. En la consulta inicial te damos la estimación actualizada para tu caso.",
  ],
  ["Vocês atendem em espanhol?", "¿Atienden en español?"],
  [
    "Sí. Para clientes de língua espanhola, o atendimento é pelo WhatsApp",
    "Sí. Para clientes de habla hispana, la atención es por WhatsApp al",
  ],

  // Visite a gente (cartão de visita)
  ["Manaus vista do alto, com a Ponte Rio Negro ao fundo", "Manaus vista desde lo alto, con el Puente Río Negro al fondo"],
  ["<dt>Segunda a sexta</dt>", "<dt>Lunes a viernes</dt>"],
  ["<dd>9h às 18h</dd>", "<dd>9 a 18 h</dd>"],
  ["</a> em português</li>", "</a> en portugués</li>"],
  ["</a> no Instagram</li>", "</a> en Instagram</li>"],
  ["Abrir no mapa", "Abrir en el mapa"],

  // Contato (cartão de embarque)
  ["Sua próxima viagem começa com uma conversa.", "Tu próximo viaje empieza con una conversación."],
  ["A análise inicial é gratuita, pelo WhatsApp.", "El análisis inicial es gratuito, por WhatsApp."],
  ["Cartão de embarque", "Tarjeta de embarque"],
  [">De Manaus<", ">Desde Manaus<"],
  [`data-varios="Para o mundo">Para Nova York</span>`, `data-varios="Al mundo">A Nueva York</span>`],
  [
    `<option value="Visto americano" data-destino="JFK:Para Nova York">Visto americano</option>`,
    `<option value="Visa americana" data-destino="JFK:A Nueva York">Visa americana</option>`,
  ],
  [
    `<option value="Renovação do visto americano" data-destino="JFK:Para Nova York">Renovação do visto americano</option>`,
    `<option value="Renovación de la visa americana" data-destino="JFK:A Nueva York">Renovación de la visa americana</option>`,
  ],
  [
    `<option value="Visto canadense" data-destino="YYZ:Para Toronto">Visto canadense</option>`,
    `<option value="Visa canadiense" data-destino="YYZ:A Toronto">Visa canadiense</option>`,
  ],
  [
    `<option value="Visto chinês" data-destino="PEK:Para Pequim">Visto chinês</option>`,
    `<option value="Visa china" data-destino="PEK:A Pekín">Visa china</option>`,
  ],
  [
    `<option value="Visto peruano" data-destino="LIM:Para Lima">Visto peruano</option>`,
    `<option value="Visa peruana" data-destino="LIM:A Lima">Visa peruana</option>`,
  ],
  [`<option value="Passaporte">Passaporte</option>`, `<option value="Pasaporte">Pasaporte</option>`],
  [`<option value="Intercâmbio">Intercâmbio</option>`, `<option value="Intercambio">Intercambio</option>`],
  ["<option value=\"primeira vez\">Primeira vez</option>", "<option value=\"primera vez\">Primera vez</option>"],
  ["<option value=\"já tive antes\">Já tive antes</option>", "<option value=\"ya la tuve antes\">Ya la tuve antes</option>"],
  ["<option value=\"ainda não sei\">Ainda não sei</option>", "<option value=\"todavía no sé\">Todavía no sé</option>"],
  ["<span>Passageiro</span>", "<span>Pasajero</span>"],
  ["<span>Cidade</span>", "<span>Ciudad</span>"],
  ["<span>Serviço</span>", "<span>Servicio</span>"],
  ["<span>Situação</span>", "<span>Situación</span>"],
  [`placeholder="Seu nome"`, `placeholder="Tu nombre"`],
  [`placeholder="Sua cidade"`, `placeholder="Tu ciudad"`],
  ["<dt>Portão</dt>", "<dt>Puerta</dt>"],
  ["<dd>Agora</dd>", "<dd>Ahora</dd>"],
  ["<dt>Análise</dt>", "<dt>Análisis</dt>"],
  ["<dd>Gratuita</dd>", "<dd>Gratuito</dd>"],
  [
    "Olá! Meu nome é {nome}, sou de {cidade} e quero ajuda com: {servico} ({situacao}).",
    "¡Hola! Me llamo {nome}, soy de {cidade} y quiero ayuda con: {servico} ({situacao}).",
  ],
  ["MAO <span>para o mundo</span>", "MAO <span>al mundo</span>"],
  ["Classe <strong>Assessoria completa</strong>", "Clase <strong>Asesoría completa</strong>"],
  ["AMAZONVISTO&lt;&lt;MAO&lt;&lt;PORTAO&lt;WHATSAPP&lt;&lt;AGORA", "AMAZONVISTO&lt;&lt;MAO&lt;&lt;PUERTA&lt;WHATSAPP&lt;&lt;AHORA"],

  // Rodapé (o cartão-postal)
  ["Boa viagem.", "Buen viaje."],
  ["<h3>Serviços</h3>", "<h3>Servicios</h3>"],
  ["<h3>A empresa</h3>", "<h3>La empresa</h3>"],
  [">Ponte Rio Negro</a>", ">Puente Río Negro</a>"],
  ["Segunda a sexta, das 9h às 18h", "De lunes a viernes, de 9 a 18 h"],
  ["Reputação no Reclame Aqui", "Reputación en Reclame Aqui"],
  ["Todos os direitos reservados.", "Todos los derechos reservados."],
  ["Desenvolvido por", "Desarrollado por"],
  ["Fotos e vídeo:", "Fotos y video:"],
  [">nuvens pela janela do avião</a>", ">nubes desde la ventana del avión</a>"],
  ["Fonte Chillax, da Indian Type Foundry, via Fontshare.", "Fuente Chillax, de Indian Type Foundry, vía Fontshare."],
  ["Voltar ao início", "Volver al inicio"],

  // Nomes curtos dos serviços (painel, botões da conversa, títulos das
  // fichas, rodapé): por último, depois das frases que os contêm.
  [">Visto americano<", ">Visa americana<"],
  [">Visto canadense<", ">Visa canadiense<"],
  [">Visto chinês<", ">Visa china<"],
  [">Visto peruano<", ">Visa peruana<"],
  [">Passaporte<", ">Pasaporte<"],
  [">Intercâmbio<", ">Intercambio<"],
];

const escapar = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const comoRegex = (s) => new RegExp(escapar(s).replace(/ +/g, "\\s+"), "g");

for (const [pt, es] of ESTRUTURA) {
  if (!h.includes(pt)) console.log("Estrutura sem correspondência: " + pt.slice(0, 80));
  h = h.split(pt).join(es);
}

const naoUsados = [];
for (const [pt, es] of TEXTOS) {
  const re = comoRegex(pt);
  if (!re.test(h)) naoUsados.push(pt);
  h = h.replace(comoRegex(pt), es);
}

// Aviso no topo: este arquivo é gerado.
h = h.replace(
  "<head>",
  `<head>
  <!-- ARQUIVO GERADO, não edite à mão. É a versão em espanhol do
       index.html, gerada por "node scripts/gerar-es.mjs". Mude o index.html
       (e, se preciso, as traduções no script) e rode o script de novo. -->`
);

writeFileSync(new URL("es.html", raiz), h.replace(/\n/g, nl));

// Relatório: traduções que não acharam o texto (index.html mudou?) e
// trechos visíveis que ainda parecem português.
if (naoUsados.length) {
  console.log("Traduções sem correspondência no index.html:");
  for (const t of naoUsados) console.log("  - " + t.slice(0, 80));
}
const visivel = h
  .replace(/<!--[\s\S]*?-->/g, "")
  .replace(/<script[\s\S]*?<\/script>/g, "")
  .replace(/<svg[\s\S]*?<\/svg>/g, "")
  .replace(/<a [^>]*lang="pt-BR"[^>]*>[\s\S]*?<\/a>/g, "") // links para o português, de propósito
  .replace(/São Paulo/g, "") // nome próprio, igual em espanhol
  .replace(/<[^>]+>/g, "\n");
const suspeitos = visivel
  .split("\n")
  .map((l) => l.trim())
  // Marcas típicas do português que não existem em espanhol (\b não serve
  // para palavras acentuadas, por isso os espaços explícitos).
  .filter((l) => /ção|ções|ã|õ|você| não | do | da | em | é | para o | ou | com | pelo | seu | sua /i.test(` ${l} `));
if (suspeitos.length) {
  console.log("Trechos que parecem português no es.html:");
  for (const s of [...new Set(suspeitos)]) console.log("  - " + s.slice(0, 100));
} else {
  console.log("es.html gerado sem sobras em português.");
}
