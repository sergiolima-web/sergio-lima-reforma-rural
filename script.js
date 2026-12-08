// Dados oficiais de contato de Sergio Lima (Lima Empresarial)
const WHATSAPP_NUMBER = '5596981152300';

// 1. Cabeçalho dinâmico e menu mobile
const siteHeader = document.getElementById('site-header');
const navToggle = document.getElementById('nav-toggle');
const primaryNav = document.getElementById('primary-nav');

function updateHeaderState() {
  if (!siteHeader) return;
  siteHeader.classList.toggle('is-scrolled', window.scrollY > 36);
}

window.addEventListener('scroll', updateHeaderState, { passive: true });
updateHeaderState();

if (navToggle && primaryNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = primaryNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  primaryNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      primaryNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// 2. Slide Criativo "Agora é pra valer"
const slides = document.querySelectorAll('.hero-slide');
const sliderTabs = document.querySelectorAll('.slider-tab');
const prevBtn = document.getElementById('slide-prev');
const nextBtn = document.getElementById('slide-next');
let currentSlide = 0;
let autoPlayTimer = null;

function showSlide(index) {
  if (!slides.length) return;
  currentSlide = (index + slides.length) % slides.length;

  slides.forEach((slide, i) => {
    slide.classList.toggle('is-active', i === currentSlide);
  });

  sliderTabs.forEach((tab, i) => {
    const active = i === currentSlide;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });
}

function restartAutoPlay() {
  if (autoPlayTimer) clearInterval(autoPlayTimer);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion) {
    autoPlayTimer = setInterval(() => showSlide(currentSlide + 1), 6500);
  }
}

sliderTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    showSlide(Number(tab.dataset.go) || 0);
    restartAutoPlay();
  });
});

if (prevBtn) {
  prevBtn.addEventListener('click', () => {
    showSlide(currentSlide - 1);
    restartAutoPlay();
  });
}

if (nextBtn) {
  nextBtn.addEventListener('click', () => {
    showSlide(currentSlide + 1);
    restartAutoPlay();
  });
}

restartAutoPlay();

// 3. Simulador Interativo do Produtor Rural Pessoa Física (LC 214)
const simFaturamento = document.getElementById('sim-faturamento');
const simFaturamentoPreview = document.getElementById('sim-faturamento-preview');
const simPerfil = document.getElementById('sim-perfil');
const simStatus = document.getElementById('sim-status');
const simDetail = document.getElementById('sim-detail');
const simRec = document.getElementById('sim-rec');

function formatBRL(value) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0
  });
}

function parseNumericInput(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  return digits ? Number(digits) : 0;
}

function formatThousands(value) {
  if (!value) return '';
  return value.toLocaleString('pt-BR');
}

function updateRuralSimulation() {
  if (!simFaturamento || !simPerfil || !simStatus || !simDetail || !simRec) return;

  const receita = parseNumericInput(simFaturamento.value);
  const formatted = formatThousands(receita);
  if (simFaturamento.value !== formatted) {
    simFaturamento.value = formatted;
  }

  if (simFaturamentoPreview) {
    simFaturamentoPreview.textContent =
      receita > 0
        ? `Valor informado: ${formatBRL(receita)}`
        : 'Digite apenas números (ex.: 4.200.000)';
  }

  const perfil = simPerfil.value;
  const limite = 3600000;

  if (receita === 0) {
    simStatus.textContent = 'Informe o faturamento anual estimado';
    simDetail.textContent = 'Digite sua receita bruta anual aproximada para conferir o enquadramento no IBS, na CBS e no CNPJ 412-0.';
    simRec.textContent = 'Recomendação: preencher o valor para simular.';
    return;
  }

  if (receita > limite) {
    simStatus.textContent = 'Contribuinte obrigatório do IBS e da CBS';
    simDetail.textContent = `Com receita anual de ${formatBRL(receita)}, você ultrapassa o limite legal de R$ 3.600.000,00 (LC 214). Perde a dispensa cadastral e precisa providenciar o CNPJ 412-0 e preparar a emissão de notas fiscais com IBS e CBS.`;
    simRec.textContent = 'Recomendação: iniciar imediatamente o diagnóstico e a inscrição no CNPJ Rural com Sergio Lima.';
    return;
  }

  if (perfil === 'sociedade') {
    simStatus.textContent = 'Atenção: risco de soma de receitas societárias';
    simDetail.textContent = `Sua receita individual estimada (${formatBRL(receita)}) está abaixo de R$ 3,6 milhões, mas quem possui participação em empresas agropecuárias precisa conferir a regra de soma de faturamento para não estourar o teto de surpresa.`;
    simRec.textContent = 'Recomendação: revisar a estrutura societária e o somatório de receitas com a Lima Empresarial.';
    return;
  }

  if (perfil === 'integrado') {
    simStatus.textContent = 'Regra específica de produtor integrado';
    simDetail.textContent = `Com receita de ${formatBRL(receita)} sob contrato de integração com agroindústria, aplicam-se normas próprias na LC 214. É fundamental revisar o contrato e alinhar a documentação fiscal com a integradora.`;
    simRec.textContent = 'Recomendação: agendar análise contratual e cadastral antes da próxima safra.';
    return;
  }

  if (perfil === 'agroindustria') {
    simStatus.textContent = 'Dispensado até 31/12/2028, mas avalie a opção regular';
    simDetail.textContent = `Com receita de ${formatBRL(receita)}, você está dispensado do CNPJ até 31 de dezembro de 2028 (Ato Conjunto RFB/CGIBS nº 8/2026). Porém, ao vender para agroindústrias, frigoríficos ou cooperativas, vale simular se optar pelo regime regular melhora sua competitividade de preço.`;
    simRec.textContent = 'Recomendação: fazer a simulação comparativa de créditos antes de decidir manter a dispensa.';
    return;
  }

  simStatus.textContent = 'Na faixa de dispensa do CNPJ até 31/12/2028';
  simDetail.textContent = `Com receita anual de ${formatBRL(receita)}, abaixo de R$ 3,6 milhões, você pode continuar emitindo notas com CPF e Inscrição Estadual até 31 de dezembro de 2028, desde que não ultrapasse o teto nem opte pelo regime regular.`;
  simRec.textContent = 'Recomendação: acompanhar o faturamento acumulado e planejar com calma a virada de 1º de janeiro de 2029.';
}

if (simFaturamento && simPerfil) {
  simFaturamento.addEventListener('input', updateRuralSimulation);
  simPerfil.addEventListener('change', updateRuralSimulation);
  updateRuralSimulation();
}

// 3A. Vitrine Criativa: Cartão Oficial Digital + Dossiê (6 Categorias Oficiais)
const officialCategories = {
  prpf: {
    sigla: 'PRPF',
    dataCurta: '30 NOV 2026',
    enquadramento: 'Natureza Jurídica 412-0 (Coletor Nacional)',
    title: 'Produtor rural (PRPF)',
    queme:
      'Quem exerce atividade rural como pessoa física, inclusive o produtor rural integrado e a Sociedade Comum de Produtor Rural.',
    exemplos: 'Produção agropecuária, pecuária e extrativismo.',
    verificar:
      'Se a sua receita bruta anual é superior a R$ 3,6 milhões e se há regras de dispensa temporária de inscrição até 31/12/2028 (Ato Conjunto RFB/CGIBS nº 08/2026).',
    prazo:
      '1ª versão disponível a partir de 30 de novembro de 2026 via Gov.br (Prata ou Ouro), com baixa prevista em dezembro de 2026. Não transforma a pessoa física em empresa.'
  },
  liberal: {
    sigla: 'PFAE',
    dataCurta: '30 NOV 2026',
    enquadramento: 'Pessoa Física com Atividade Econômica (Comprovante PFAE)',
    title: 'Profissional liberal ou autônomo',
    queme: 'Quem exerce atividade regulamentada ou presta serviços de forma habitual.',
    exemplos: 'Médico, engenheiro, advogado, contador, consultor e instrutor.',
    verificar:
      'Se a sua atividade está contemplada na legislação e se há exigência de registro em conselho profissional.',
    prazo:
      '1ª versão disponível a partir de 30 de novembro de 2026 (inscrição e alteração) e dezembro de 2026 (baixa). Emite comprovante específico de PFAE, não o Cartão CNPJ tradicional.'
  },
  imoveis: {
    sigla: 'PFAE',
    dataCurta: '30 NOV 2026',
    enquadramento: 'Pessoa Física com Atividade Econômica (Imóveis e Aluguéis)',
    title: 'Pessoa física em operações com bens imóveis',
    queme: 'Quem realiza venda, locação, arrendamento, cessão ou outros negócios com imóveis.',
    exemplos: 'Venda de imóvel, locação residencial ou comercial e arrendamento.',
    verificar:
      'Se as operações que você realiza se enquadram como fato gerador do IBS e da CBS (como limites de imóveis locados e receita anual previstos na LC 214/2025).',
    prazo:
      '1ª versão disponível a partir de 30 de novembro de 2026 no Portal de Serviços da Receita Federal via conta Gov.br (Prata ou Ouro).'
  },
  cartorio: {
    sigla: 'PFAE',
    dataCurta: '30 NOV 2026',
    enquadramento: 'Pessoa Física com Atividade Econômica (Cartórios)',
    title: 'Titular de serviços notariais e de registro',
    queme: 'Quem é titular de cartório ou de delegação de serviços notariais e de registro.',
    exemplos: 'Tabelião, registrador civil e registrador de imóveis.',
    verificar: 'Se você é o titular da delegação do serviço notarial ou de registro.',
    prazo:
      '1ª versão disponível a partir de 30 de novembro de 2026 via Gov.br (Prata ou Ouro), com comprovante próprio de PFAE exibindo nome e os 8 primeiros dígitos do CNPJ.'
  },
  tac: {
    sigla: 'TAC',
    dataCurta: '08 MAR 2027',
    enquadramento: 'Pessoa Física com Atividade Econômica (2ª Versão do Sistema)',
    title: 'Transportador autônomo de cargas (TAC)',
    queme: 'Quem atua no transporte de cargas como pessoa física, de forma autônoma e habitual.',
    exemplos: 'Transporte autônomo de cargas.',
    verificar: 'Se a sua atividade ou operação tem previsão legal de sujeição ao IBS e à CBS.',
    prazo:
      'Atenção: a inscrição, a alteração e a baixa do TAC estarão disponíveis na 2ª versão do sistema, com previsão de disponibilização a partir de 8 de março de 2027.'
  },
  demais: {
    sigla: 'PFAE',
    dataCurta: '30 NOV 2026',
    enquadramento: 'Pessoa Física com Atividade Econômica (Demais Atividades)',
    title: 'Demais pessoas físicas',
    queme:
      'Outras pessoas físicas que, por força da legislação, sejam contribuintes ou responsáveis tributários do IBS e da CBS.',
    exemplos: 'Demais atividades econômicas previstas em lei como contribuintes ou responsáveis tributários.',
    verificar: 'Se a sua atividade ou operação tem previsão legal de sujeição ao IBS e à CBS.',
    prazo:
      '1ª versão disponível a partir de 30 de novembro de 2026 via Gov.br (Prata ou Ouro). A inscrição no CNPJ não transforma a pessoa física em pessoa jurídica.'
  }
};

const dockButtons = document.querySelectorAll('.dock-item');
const officialIdCard = document.getElementById('official-id-card');
const catSigla = document.getElementById('cat-sigla');
const catDataCurta = document.getElementById('cat-data-curta');
const catEnquadramento = document.getElementById('cat-enquadramento');
const catTitle = document.getElementById('cat-title');
const catQueme = document.getElementById('cat-queme');
const catExemplos = document.getElementById('cat-exemplos');
const catVerificar = document.getElementById('cat-verificar');
const catPrazo = document.getElementById('cat-prazo');
const catCta = document.getElementById('cat-cta');
const mensagemInput = document.getElementById('mensagem');

function updateCategoryCard(key) {
  const data = officialCategories[key];
  if (!data) return;

  dockButtons.forEach((btn) => {
    const active = btn.dataset.cat === key;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  if (officialIdCard) {
    officialIdCard.classList.add('is-updating');
    setTimeout(() => officialIdCard.classList.remove('is-updating'), 180);
  }

  if (catSigla) catSigla.textContent = data.sigla;
  if (catDataCurta) catDataCurta.textContent = data.dataCurta;
  if (catEnquadramento) catEnquadramento.textContent = data.enquadramento;
  if (catTitle) catTitle.textContent = data.title;
  if (catQueme) catQueme.textContent = data.queme;
  if (catExemplos) catExemplos.textContent = data.exemplos;
  if (catVerificar) catVerificar.textContent = data.verificar;
  if (catPrazo) catPrazo.textContent = data.prazo;

  if (catCta) {
    catCta.dataset.selectedCategory = data.title;
  }
}

dockButtons.forEach((btn) => {
  btn.addEventListener('click', () => updateCategoryCard(btn.dataset.cat));
});

if (catCta) {
  catCta.addEventListener('click', () => {
    const chosen = catCta.dataset.selectedCategory || 'Produtor rural (PRPF)';
    if (mensagemInput) {
      mensagemInput.value = `Quero marcar uma consulta sobre o enquadramento na categoria: ${chosen}.`;
    }
  });
}

updateCategoryCard('prpf');

// 3B. Abas do Guia Oficial PRPF e PFAE
const guideTabs = document.querySelectorAll('.guide-tab');
const guidePanels = document.querySelectorAll('.guide-panel');

guideTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const key = tab.dataset.guide;

    guideTabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', String(active));
    });

    guidePanels.forEach((panel) => {
      const match = panel.id === `guide-${key}`;
      panel.classList.toggle('is-active', match);
      panel.hidden = !match;
    });
  });
});

// 4. Datas Importantes Interativas
const importantDates = {
  nov2026: {
    display: '30 Nov / 2026',
    title: 'Início da 1ª versão do CNPJ para Pessoa Física (PRPF e PFAE)',
    description:
      'A partir de 30 de novembro de 2026 entram no ar a inscrição e a alteração cadastral no Portal de Serviços da Receita Federal (100% digital via Gov.br Prata ou Ouro), em paralelo ao ano-teste das alíquotas de 0,9% da CBS e 0,1% do IBS.',
    action:
      'Auditar o faturamento anual, conferir o nível da conta Gov.br (Prata ou Ouro), reunir o CIB das propriedades e marcar uma consulta para definir dispensa ou opção regular.',
    law: 'Art. 59 da LC 214/2025, art. 105 do Decreto nº 12.955/2026 e Ato Conjunto RFB/CGIBS nº 08/2026.'
  },
  dez2026: {
    display: 'Dez / 2026',
    title: 'Previsão de liberação da baixa cadastral no sistema',
    description:
      'Ainda em dezembro de 2026 está prevista a liberação da funcionalidade de baixa da inscrição no serviço CNPJ para Pessoa Física, completando o ciclo cadastral da primeira versão do sistema.',
    action:
      'Organizar a documentação de encerramento ou alteração de vínculos rurais (arrendamento, parceria, comodato ou locação) antes da virada do ano.',
    law: 'Cronograma da 1ª versão do sistema CNPJ para Pessoa Física da Receita Federal.'
  },
  ano2027: {
    display: 'Jan / 2027',
    title: 'Entrada plena da CBS e extinção de PIS e Cofins',
    description:
      'A Contribuição sobre Bens e Serviços passa a ser cobrada em alíquota integral. Produtores rurais acima de R$ 3,6 milhões ou optantes pelo regime regular (art. 165) já operam na nova lógica de aproveitamento e transferência de créditos.',
    action:
      'Revisar preços de venda, contratos com cooperativas e frigoríficos e o controle de créditos sobre insumos agrícolas.',
    law: 'Cronograma constitucional da Reforma Tributária e LC 214/2025.'
  },
  dez2028: {
    display: '31 Dez / 2028',
    title: 'Prazo limite da dispensa temporária do CNPJ (Ato Conjunto nº 08)',
    description:
      'O Ato Conjunto RFB/CGIBS nº 08, de 13 de novembro de 2026, dispensou até 31 de dezembro de 2028 da obrigatoriedade do CNPJ o produtor rural PF com receita abaixo de R$ 3,6 milhões que não optou pelo regime regular, inclusive o produtor integrado.',
    action:
      'Até esta data, quem está na faixa de dispensa segue identificado pelo CPF, mas deve se antecipar para não enfrentar fila ou bloqueio na transição.',
    law: 'Ato Conjunto RFB/CGIBS nº 08, de 13 de novembro de 2026.'
  },
  jan2029: {
    display: '1º Jan / 2029',
    title: 'Exigência definitiva do CNPJ e transição gradual até 2033',
    description:
      'Encerrada a dispensa temporária, o CNPJ passa a ser exigível a partir de 1º de janeiro de 2029 (salvo nova prorrogação), junto ao início da redução gradual de ICMS e ISS (10% ao ano) até a vigência integral do IBS e da CBS em 2033.',
    action:
      'Estar com o CNPJ 412-0 ativo, CIB das propriedades conferido e rotina contábil ajustada para a convivência dos tributos.',
    law: 'Emenda Constitucional nº 132/2023 e Lei Complementar nº 214/2025.'
  }
};

const dateButtons = document.querySelectorAll('.timeline-step');
const dateDisplay = document.getElementById('date-display');
const dateTitle = document.getElementById('date-title');
const dateDescription = document.getElementById('date-description');
const dateAction = document.getElementById('date-action');
const dateLaw = document.getElementById('date-law');

dateButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const key = button.dataset.date;
    const data = importantDates[key];
    if (!data) return;

    dateButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', String(active));
    });

    if (dateDisplay) dateDisplay.textContent = data.display;
    if (dateTitle) dateTitle.textContent = data.title;
    if (dateDescription) dateDescription.textContent = data.description;
    if (dateAction) dateAction.textContent = data.action;
    if (dateLaw) dateLaw.textContent = data.law;
  });
});

// 5. Envio do formulário de regularização para o WhatsApp de Sergio Lima
const proposalForm = document.getElementById('proposal-form');
const formFeedback = document.getElementById('form-feedback');

if (proposalForm && formFeedback) {
  proposalForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const nome = document.getElementById('nome')?.value.trim();
    const propriedade = document.getElementById('propriedade')?.value.trim();
    const atividade = document.getElementById('atividade')?.value;
    const faixa = document.getElementById('faixa')?.value;
    const mensagem = document.getElementById('mensagem')?.value.trim();

    if (!nome || !propriedade) {
      formFeedback.textContent = 'Informe seu nome e a fazenda ou cidade para iniciar o atendimento.';
      return;
    }

    const lines = [
      `Olá, Sergio Lima. Meu nome é ${nome} (${propriedade}).`,
      `Quero regularizar minha situação de Produtor Rural Pessoa Física (CNPJ e Reforma Tributária).`,
      `Atividade principal: ${atividade}.`,
      `Faturamento anual estimado: ${faixa}.`
    ];

    if (mensagem) {
      lines.push(`Detalhes: ${mensagem}`);
    }

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    formFeedback.textContent = 'Mensagem pronta. Abrindo o WhatsApp para falar com Sergio Lima.';
    window.open(whatsappUrl, 'whatsapp_sergio');
  });
}

// 6. Marcador real de visitas (visitantes liberados 1x por sessão; dono bloqueado)
(function initVisitCounter() {
  const valueEl = document.getElementById('visit-value');
  if (!valueEl) return;

  const OWNER_KEY = 'sergio_lima_owner_ignore_visits';
  const SESSION_KEY = 'sergio_lima_visit_counted_session';

  const params = new URLSearchParams(window.location.search);
  const donoParam = params.get('dono');

  if (donoParam === 'sim' || donoParam === '1' || donoParam === 'true') {
    localStorage.setItem(OWNER_KEY, '1');
    document.cookie = 'sergio_dono=1; max-age=31536000; path=/; SameSite=Lax';
  } else if (donoParam === 'nao' || donoParam === '0' || donoParam === 'false') {
    localStorage.removeItem(OWNER_KEY);
    document.cookie = 'sergio_dono=; max-age=0; path=/; SameSite=Lax';
  }

  const isLocalhost =
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1' ||
    window.location.protocol === 'file:';

  if (isLocalhost) {
    valueEl.textContent = '0';
    return;
  }

  const isOwner =
    localStorage.getItem(OWNER_KEY) === '1' ||
    document.cookie.includes('sergio_dono=1');

  const alreadyCounted = sessionStorage.getItem(SESSION_KEY) === '1';
  const shouldCount = !isOwner && !alreadyCounted;
  const endpoint = shouldCount ? '/api/visitas?modo=contar' : '/api/visitas?modo=ler';

  fetch(endpoint)
    .then((response) => response.json())
    .then((data) => {
      if (typeof data.value === 'number') {
        valueEl.textContent = data.value.toLocaleString('pt-BR');
        if (shouldCount) {
          sessionStorage.setItem(SESSION_KEY, '1');
        }
      } else {
        valueEl.textContent = '0';
      }
    })
    .catch(() => {
      valueEl.textContent = '0';
    });
})();
