/* =========================================================
   LABORATÓRIO MUSICAL: conteúdo e comportamento do site

   Para atualizar o site, você só precisa mexer nas listas abaixo
   (OFICINAS, EVENTOS e LINK_FEEDBACK). O HTML é montado sozinho.

   - Datas no formato AAAA-MM-DD (ex.: '2027-03-15').
   - Em "link", cole o link do Google Forms (botão "Enviar" > ícone de link).
   - "inscricoesAbertas: false" deixa o botão apagado depois que o formulário fechar.
   ========================================================= */

const OFICINAS = [
  {
    nome: 'Violão',
    nivel: 'Iniciante',
    vagas: '4 vagas',
    descricao: 'Acordes, ritmo e as primeiras músicas completas.',
    quando: '[DIA] · [HORÁRIO]',
    onde: 'Lab. do Olhar',
    link: 'https://forms.gle/KmMqcebTFZ3gHW9aA'
  },
  {
    nome: 'Canto Coral',
    nivel: 'Todos os níveis',
    vagas: '10 vagas',
    descricao: 'Respiração, afinação e presença de palco.',
    quando: '[DIA] · [HORÁRIO]',
    onde: 'Lab do Olhar',
    link: 'https://forms.gle/j1i7wL8uNAXTFRN69'
  },
  {
    nome: 'Flauta doce',
    nivel: 'Iniciante',
    vagas: '6 vagas',
    descricao: 'Ritmos clássicos e prática em grupo.',
    quando: '[DIA] · [HORÁRIO]',
    onde: 'Lab do Olhar',
    link: 'https://forms.gle/SKHHhgPXuGGQ2CCu7'
  },
  {
    nome: 'Teclas',
    nivel: 'Iniciante',
    vagas: '3 vagas',
    descricao: 'Ritmos brasileiros e prática em grupo.',
    quando: '[DIA] · [HORÁRIO]',
    onde: 'Estúdio',
    link: 'https://forms.gle/eNzyWwzaZN9oyu6T6'
  }
];

const EVENTOS = [
  {
    nome: 'Almossom',
    data: '2027-03-15',
    horario: '[HORÁRIO]',
    local: 'Auditório',
    descricao: 'Apresentações ao vivo no intervalo do almoço. Inscreva sua banda ou apresentação solo!',
    botao: 'Inscrever apresentação',
    link: 'https://forms.gle/COLE-O-LINK-AQUI',
    inscricoesAbertas: true
  },
  {
    nome: 'Show de Talentos',
    data: '2027-11-10',
    horario: 'O dia todo!',
    local: 'Auditório',
    descricao: 'Música, dança, poesia, teatro: o palco aberto da escola.',
    botao: 'Inscrever talento',
    link: 'https://forms.gle/COLE-O-LINK-AQUI',
    inscricoesAbertas: true
  },
  {
    nome: 'Exposição artística',
    data: '2027-03-22',
    horario: 'A semana toda!',
    local: 'Biblioteca',
    descricao: 'Desenhos, fotos e obras dos alunos em exposição.',
    botao: 'Inscrever obra',
    link: 'https://forms.gle/COLE-O-LINK-AQUI',
    inscricoesAbertas: true
  }
];

const LINK_FEEDBACK = 'https://forms.gle/COLE-O-LINK-AQUI';

/**/

function criar(tag, classe, texto) {
  const el = document.createElement(tag);
  if (classe) el.className = classe;
  if (texto !== undefined) el.textContent = texto;
  return el;
}

// '2027-03-15' -> '15 mar'
function formatarData(iso) {
  if (!iso) return '[DATA]';
  const [ano, mes, dia] = iso.split('-').map(Number);
  const data = new Date(ano, mes - 1, dia);
  return data
    .toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
    .replace('.', '')
    .replace(' de ', ' ');
}

function botaoLink(texto, link, classes) {
  const a = criar('a', 'botao ' + classes, texto);
  a.href = link;
  a.target = '_blank';
  a.rel = 'noopener';
  return a;
}

/* Oficinas */
function montarOficinas() {
  const lista = document.getElementById('lista-oficinas');
  if (!lista) return;

  OFICINAS.forEach((o) => {
    const card = criar('article', 'card');

    const topo = criar('div', 'card__topo');
    topo.append(criar('span', 'card__nivel', o.nivel), criar('span', 'card__vagas', o.vagas));

    const info = criar('div', 'card__info');
    info.append(criar('span', '', 'Quando: ' + o.quando), criar('span', '', 'Onde: ' + o.onde));

    card.append(
      topo,
      criar('h3', '', o.nome),
      criar('p', 'card__desc', o.descricao),
      info,
      botaoLink('Inscrever-se', o.link, 'botao--escuro')
    );
    lista.append(card);
  });
}

/* Eventos */
function montarEventos() {
  const lista = document.getElementById('lista-eventos');
  if (!lista) return;

  EVENTOS.forEach((e) => {
    const linha = criar('div', 'evento' + (e.inscricoesAbertas ? '' : ' evento--fechado'));

    const texto = criar('div', 'evento__texto');
    texto.append(criar('h3', '', e.nome), criar('p', '', e.descricao));

    const rotulo = e.inscricoesAbertas ? e.botao + ' →' : 'Inscrições encerradas';

    linha.append(
      criar('div', 'evento__data', formatarData(e.data)),
      texto,
      botaoLink(rotulo, e.link, 'botao--contorno')
    );
    lista.append(linha);
  });
}

/* ---------- Card "Próximo evento" ----------
   Mostra o evento com a data futura mais próxima.
   Se nenhum tiver data, mostra o primeiro da lista. */
function montarProximoEvento() {
  const card = document.getElementById('proximo-evento');
  if (!card || EVENTOS.length === 0) return;

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  const futuros = EVENTOS
    .filter((e) => e.data && new Date(e.data + 'T00:00') >= hoje)
    .sort((a, b) => a.data.localeCompare(b.data));

  const ev = futuros[0] || EVENTOS[0];

  card.querySelector('[data-campo="data"]').textContent = formatarData(ev.data);
  card.querySelector('[data-campo="nome"]').textContent = ev.nome;
  card.querySelector('[data-campo="descricao"]').textContent = ev.descricao;
  card.querySelector('[data-campo="info"]').textContent = ev.local + ' · ' + ev.horario;

  const link = card.querySelector('[data-campo="link"]');
  link.href = ev.link;
  if (!ev.inscricoesAbertas) {
    link.textContent = 'Inscrições encerradas';
    link.style.opacity = '.5';
    link.style.pointerEvents = 'none';
  }
}

/* Menu mobile */
function ativarMenu() {
  const botao = document.querySelector('.menu-botao');
  const menu = document.getElementById('menu');
  if (!botao || !menu) return;

  function fechar() {
    menu.classList.remove('aberto');
    botao.setAttribute('aria-expanded', 'false');
    botao.setAttribute('aria-label', 'Abrir menu');
  }

  botao.addEventListener('click', () => {
    const aberto = menu.classList.toggle('aberto');
    botao.setAttribute('aria-expanded', String(aberto));
    botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  });

  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', fechar));

}

/* Iniciar */
document.addEventListener('DOMContentLoaded', () => {
  montarOficinas();
  montarEventos();
  montarProximoEvento();
  ativarMenu();

  const feedback = document.getElementById('link-feedback');
  if (feedback) feedback.href = LINK_FEEDBACK;

  const ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();
});