/* =========================================================
   ARTISTAS: lista e comportamento da página

   Para adicionar um artista, copie um bloco { ... } da lista,
   cole no final (com vírgula entre os blocos) e troque os dados.

   Campos:
   - area: 'musica', 'artes', 'danca' ou 'poesia' (igual aos botões de filtro)
   - foto: caminho da foto principal, ex.: 'img/artistas/ana.jpg' ('' = sem foto)
   - video: só o código do YouTube. No link https://youtu.be/dQw4w9WgXcQ
            o código é dQw4w9WgXcQ ('' = sem vídeo)
   - fotos: outras fotos que aparecem como miniaturas no perfil
   - destaque: true em UM artista para ele aparecer no card grande
   ========================================================= */

const ARTISTAS = [
  {
    nome: '[Nome do artista]',
    turma: '[Turma]',
    area: 'musica',
    especialidade: 'Voz e violão',
    frase: '[Uma frase sobre o trabalho.]',
    bio: '[Bio completa: como começou, o que gosta de criar, o que quer fazer a seguir.]',
    citacao: '[Uma frase do artista sobre o que a arte significa pra ele.]',
    estilo: '[MPB, indie…]',
    influencias: '[Artistas que inspiram]',
    desde: '[Ano]',
    apresentacoes: ['Almossom [mês/ano]', 'Show de Talentos [ano]'],
    foto: '',
    fotos: [],
    video: '',
    instagram: 'https://instagram.com/',
    link: { texto: 'Ouvir no YouTube', url: 'https://youtube.com/' },
    destaque: true
  },
  {
    nome: '[Nome da banda]',
    turma: '[Turmas]',
    area: 'musica',
    especialidade: 'Banda de rock',
    frase: '[Uma frase sobre o trabalho.]',
    bio: '[Bio da banda.]',
    citacao: '',
    estilo: '[Rock]',
    influencias: '',
    desde: '[Ano]',
    apresentacoes: ['Show de Talentos [ano]'],
    foto: '',
    fotos: [],
    video: 'COLE-O-CODIGO',
    instagram: '',
    link: null,
    destaque: false
  },
  {
    nome: '[Nome]',
    turma: '[Turma]',
    area: 'artes',
    especialidade: 'Ilustração',
    frase: '[Uma frase sobre o trabalho.]',
    bio: '[Bio.]',
    citacao: '',
    estilo: '[Aquarela, digital…]',
    influencias: '',
    desde: '[Ano]',
    apresentacoes: ['Exposição artística [ano]'],
    foto: '',
    fotos: [],
    video: '',
    instagram: '',
    link: null,
    destaque: false
  },
  {
    nome: '[Nome do grupo]',
    turma: '[Turmas]',
    area: 'danca',
    especialidade: 'Dança urbana',
    frase: '[Uma frase sobre o trabalho.]',
    bio: '[Bio do grupo.]',
    citacao: '',
    estilo: '[Hip-hop, breaking…]',
    influencias: '',
    desde: '[Ano]',
    apresentacoes: ['Show de Talentos [ano]'],
    foto: '',
    fotos: [],
    video: 'COLE-O-CODIGO',
    instagram: '',
    link: null,
    destaque: false
  },
  {
    nome: '[Nome]',
    turma: '[Turma]',
    area: 'poesia',
    especialidade: 'Slam e poesia falada',
    frase: '[Uma frase sobre o trabalho.]',
    bio: '[Bio.]',
    citacao: '',
    estilo: '[Slam]',
    influencias: '',
    desde: '[Ano]',
    apresentacoes: [],
    foto: '',
    fotos: [],
    video: '',
    instagram: '',
    link: null,
    destaque: false
  }
];

// Link do Google Forms para alunos mandarem o trabalho
const LINK_ENVIAR_TRABALHO = 'https://forms.gle/COLE-O-LINK-AQUI';

// Nome que aparece na tela para cada área
const NOMES_AREAS = {
  musica: 'Música',
  artes: 'Artes visuais',
  danca: 'Dança',
  poesia: 'Poesia'
};


/* =========================================================
   Daqui pra baixo é a parte que monta a página.
   Não precisa mexer para atualizar o conteúdo.
   ========================================================= */

// Ícone de play (triângulo) em SVG
function iconePlay(tamanho) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('width', tamanho);
  svg.setAttribute('height', tamanho);
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', '#17161C');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', 'M7 4.5v15l13-7.5z');
  svg.append(path);
  return svg;
}

// Cria um elemento com classe e texto
function el(tag, classe, texto) {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texto) e.textContent = texto;
  return e;
}

// Caixa de mídia: mostra a foto, ou um espaço com legenda se não tiver foto
function caixaMidia(src, legenda, escura) {
  const caixa = el('div', 'midia' + (escura ? ' midia--escura' : ''));
  if (src) {
    const img = document.createElement('img');
    img.src = src;
    img.alt = legenda;
    img.loading = 'lazy';
    caixa.append(img);
  } else {
    caixa.textContent = legenda;
  }
  return caixa;
}

// Imagem de capa do vídeo, gerada pelo próprio YouTube
function capaDoVideo(codigo) {
  return 'https://img.youtube.com/vi/' + codigo + '/hqdefault.jpg';
}

function temVideo(a) {
  return a.video && a.video !== 'COLE-O-CODIGO';
}

// Ficha com estilo, influências etc. (só mostra os campos preenchidos)
function montarFicha(dl, a) {
  dl.replaceChildren();
  const itens = [
    ['Estilo', a.estilo],
    ['Influências', a.influencias],
    ['Já se apresentou em', a.apresentacoes.join(', ')],
    ['No Lab desde', a.desde]
  ];
  itens.forEach(([titulo, valor]) => {
    if (!valor) return;
    const bloco = el('div');
    bloco.append(el('dt', '', titulo), el('dd', '', valor));
    dl.append(bloco);
  });
}

/* ---------- Card grande (destaque) ---------- */
function montarDestaque() {
  const card = document.getElementById('destaque');
  const a = ARTISTAS.find((x) => x.destaque);
  if (!a) { card.hidden = true; return; }

  const midia = el('div', 'destaque-artista__midia');
  const capa = a.foto || (temVideo(a) ? capaDoVideo(a.video) : '');
  midia.append(caixaMidia(capa, 'Vídeo ou foto da apresentação'));

  if (temVideo(a)) {
    const play = el('button', 'botao-play');
    play.setAttribute('aria-label', 'Assistir vídeo de ' + a.nome);
    play.append(iconePlay(26));
    play.addEventListener('click', () => abrirPerfil(a));
    midia.append(play);
  }

  const texto = el('div', 'destaque-artista__texto');
  const titulo = el('div');
  titulo.append(el('h2', '', a.nome), el('p', 'turma', a.turma + ' · ' + a.especialidade));

  const ficha = el('dl', 'ficha');
  montarFicha(ficha, a);

  const botoes = el('div', 'destaque-artista__botoes');
  const verPerfil = el('button', 'botao botao--escuro', 'Ver perfil completo');
  verPerfil.addEventListener('click', () => abrirPerfil(a));
  botoes.append(verPerfil);
  if (a.instagram) botoes.append(linkExterno('Instagram', a.instagram, 'botao botao--contorno-escuro'));

  texto.append(el('span', 'selo', 'Artista em destaque'), titulo, el('p', 'destaque-artista__bio', a.bio), ficha, botoes);
  card.append(midia, texto);
}

function linkExterno(texto, url, classe) {
  const link = el('a', classe, texto);
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener';
  return link;
}

/* ---------- Grade de cards ---------- */
function montarGrade() {
  const grade = document.getElementById('grade-artistas');

  ARTISTAS.filter((a) => !a.destaque).forEach((a) => {
    const card = el('article', 'card-artista');
    card.dataset.area = a.area;

    // Foto com etiquetas por cima
    const capa = a.foto || (temVideo(a) ? capaDoVideo(a.video) : '');
    const midia = caixaMidia(capa, 'Foto', true);
    const etiquetas = el('div', 'card-artista__etiquetas');
    etiquetas.append(el('span', 'etiqueta-area', NOMES_AREAS[a.area] || a.area));
    if (temVideo(a) || a.video === 'COLE-O-CODIGO') {
      const v = el('span', 'etiqueta-video');
      v.append(iconePlay(12), document.createTextNode('Vídeo'));
      etiquetas.append(v);
    }
    midia.append(etiquetas);

    const nome = el('div');
    nome.append(el('h3', '', a.nome), el('p', 'card-artista__turma', a.turma + ' · ' + a.especialidade));

    const abrir = el('button', 'card-artista__abrir', 'Conhecer →');
    abrir.setAttribute('aria-label', 'Conhecer ' + a.nome);

    card.append(midia, nome, el('p', 'card-artista__frase', a.frase), abrir);

    // O card inteiro é clicável; o botão garante que funcione pelo teclado
    card.addEventListener('click', () => abrirPerfil(a));
    grade.append(card);
  });
}

/* ---------- Filtros ---------- */
function ativarFiltros() {
  const botoes = document.querySelectorAll('.filtro');
  const vazio = document.getElementById('grade-vazia');

  botoes.forEach((botao) => {
    botao.addEventListener('click', () => {
      const area = botao.dataset.area;
      botoes.forEach((b) => b.setAttribute('aria-pressed', String(b === botao)));

      let visiveis = 0;
      document.querySelectorAll('.card-artista').forEach((card) => {
        const mostrar = area === 'todos' || card.dataset.area === area;
        card.hidden = !mostrar;
        if (mostrar) visiveis++;
      });
      vazio.hidden = visiveis > 0;
    });
  });
}

/* ---------- Janela de perfil ---------- */
const perfil = document.getElementById('perfil');

function mostrarNaPrincipal(item, legenda) {
  const nova = document.getElementById('perfil-principal');
  nova.className = 'perfil__principal midia';
  nova.replaceChildren(); // limpa (e para o vídeo anterior)

  if (item.tipo === 'video') {
    const iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + item.codigo;
    iframe.title = 'Vídeo de ' + legenda;
    iframe.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;
    nova.append(iframe);
  } else if (item.src) {
    const img = document.createElement('img');
    img.src = item.src;
    img.alt = legenda;
    nova.append(img);
  } else {
    nova.textContent = 'Foto ou vídeo';
  }
}

function abrirPerfil(a) {
  document.getElementById('perfil-area').textContent = NOMES_AREAS[a.area] || a.area;
  document.getElementById('perfil-nome').textContent = a.nome;
  document.getElementById('perfil-turma').textContent = a.turma + ' · ' + a.especialidade;
  document.getElementById('perfil-bio').textContent = a.bio;
  document.getElementById('perfil-frase').textContent = a.citacao ? '“' + a.citacao + '”' : '';

  // Ficha: só estilo e desde (as apresentações vão no rodapé)
  const ficha = document.getElementById('perfil-ficha');
  ficha.replaceChildren();
  [['Estilo', a.estilo], ['No Lab desde', a.desde]].forEach(([t, v]) => {
    if (!v) return;
    const bloco = el('div');
    bloco.append(el('dt', '', t), el('dd', '', v));
    ficha.append(bloco);
  });

  // Mídias: vídeo primeiro, depois as fotos
  const midias = [];
  if (temVideo(a)) midias.push({ tipo: 'video', codigo: a.video, capa: capaDoVideo(a.video) });
  if (a.foto) midias.push({ tipo: 'foto', src: a.foto });
  a.fotos.forEach((src) => midias.push({ tipo: 'foto', src }));

  mostrarNaPrincipal(midias[0] || {}, a.nome);

  const miniaturas = document.getElementById('perfil-miniaturas');
  miniaturas.replaceChildren();
  if (midias.length > 1) {
    midias.forEach((m, i) => {
      const mini = el('button', 'miniatura midia');
      mini.setAttribute('aria-label', (m.tipo === 'video' ? 'Ver vídeo ' : 'Ver foto ') + (i + 1));
      mini.setAttribute('aria-current', String(i === 0));
      const img = document.createElement('img');
      img.src = m.tipo === 'video' ? m.capa : m.src;
      img.alt = '';
      mini.append(img);
      if (m.tipo === 'video') {
        const p = el('span', 'icone-play');
        p.append(iconePlay(14));
        mini.append(p);
      }
      mini.addEventListener('click', () => {
        miniaturas.querySelectorAll('.miniatura').forEach((x) => x.setAttribute('aria-current', String(x === mini)));
        mostrarNaPrincipal(m, a.nome);
      });
      miniaturas.append(mini);
    });
  }

  // Rodapé: apresentações e links
  const apres = document.getElementById('perfil-apresentacoes');
  apres.replaceChildren();
  if (a.apresentacoes.length) {
    apres.append(el('span', '', 'Apresentações:'));
    a.apresentacoes.forEach((p) => apres.append(el('span', 'pilula', p)));
  }

  const links = document.getElementById('perfil-links');
  links.replaceChildren();
  if (a.instagram) links.append(linkExterno('Instagram', a.instagram, 'botao botao--contorno-escuro'));
  if (a.link) links.append(linkExterno(a.link.texto, a.link.url, 'botao botao--escuro'));

  perfil.showModal();
}

function fecharPerfil() {
  perfil.close();
}

// Ao fechar, remove o vídeo para ele parar de tocar
perfil.addEventListener('close', () => {
  const principal = document.getElementById('perfil-principal');
  principal.replaceChildren();
});

document.getElementById('perfil-fechar').addEventListener('click', fecharPerfil);

// Fecha ao clicar fora da janela (no fundo escuro)
perfil.addEventListener('click', (ev) => {
  if (ev.target === perfil) fecharPerfil();
});

/* ---------- Iniciar ---------- */
montarDestaque();
montarGrade();
ativarFiltros();
document.getElementById('link-enviar-trabalho').href = LINK_ENVIAR_TRABALHO;
