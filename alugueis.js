// Dados oficiais de contato de Sergio Lima (Lima Empresarial)
const WHATSAPP_NUMBER = '5596981152300';

// 1. Cabeçalho dinâmico e menu mobile
const headerEl = document.getElementById('alu-header');
const navToggle = document.getElementById('alu-nav-toggle');
const navEl = document.getElementById('alu-nav');

function updateHeaderState() {
  if (!headerEl) return;
  headerEl.classList.toggle('is-scrolled', window.scrollY > 36);
}

window.addEventListener('scroll', updateHeaderState, { passive: true });
updateHeaderState();

if (navToggle && navEl) {
  navToggle.addEventListener('click', () => {
    const isOpen = navEl.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navEl.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navEl.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// 2. Simulador Horizontal de Aluguéis na Pessoa Física (LC 214)
const aluImoveis = document.getElementById('alu-imoveis');
const aluMensal = document.getElementById('alu-mensal');
const aluTipo = document.getElementById('alu-tipo');
const aluStatus = document.getElementById('alu-status');
const aluDetail = document.getElementById('alu-detail');
const aluAnualVal = document.getElementById('alu-anual-val');
const aluRedutorVal = document.getElementById('alu-redutor-val');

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

function updateRentalsSimulation() {
  if (!aluImoveis || !aluMensal || !aluTipo || !aluStatus || !aluDetail || !aluAnualVal || !aluRedutorVal) return;

  const imoveis = Math.max(0, Number(aluImoveis.value) || 0);
  const mensal = parseNumericInput(aluMensal.value);
  const formatted = formatThousands(mensal);
  if (aluMensal.value !== formatted) {
    aluMensal.value = formatted;
  }

  const anual = mensal * 12;
  aluAnualVal.textContent = mensal > 0 ? formatBRL(anual) : 'R$ 0';

  if (imoveis === 0 || mensal === 0) {
    aluStatus.textContent = 'Informe os dados acima para simular';
    aluDetail.textContent = 'Preencha a quantidade de imóveis locados e a receita mensal aproximada.';
    aluRedutorVal.textContent = 'R$ 600 por imóvel residencial';
    return;
  }

  const tipo = aluTipo.value;
  const regraHabitualidade = imoveis > 3 && anual > 240000;
  const regraTeto = anual > 288000;
  const isContribuinte = regraHabitualidade || regraTeto;
  const redutorSocialMensal = imoveis * 600;

  if (tipo === 'temporada') {
    aluRedutorVal.textContent = 'Redução de 40% (Hotelaria)';
    if (isContribuinte) {
      aluStatus.textContent = 'Atenção: temporada entra em regra semelhante à hotelaria';
      aluDetail.textContent = `Com ${imoveis} ${imoveis === 1 ? 'imóvel' : 'imóveis'} e receita anual de ${formatBRL(anual)}, você ultrapassa os limites da LC 214 na Pessoa Física. Locações por temporada (até 90 dias) têm redução de 40% na alíquota padrão, carga maior que os 70% da locação longa.`;
    } else {
      aluStatus.textContent = 'Abaixo dos limites gerais, mas atenção à temporada';
      aluDetail.textContent = `Com ${imoveis} ${imoveis === 1 ? 'imóvel' : 'imóveis'} e receita anual de ${formatBRL(anual)}, você fica abaixo do teto geral da Pessoa Física. Porém, se ampliar a carteira ou superar R$ 288 mil/ano, contratos até 90 dias caem na redução de 40%.`;
    }
    return;
  }

  if (tipo === 'comercial') {
    aluRedutorVal.textContent = 'Redução de 70% na alíquota';
  } else {
    aluRedutorVal.textContent = `Até ${formatBRL(redutorSocialMensal)}/mês (${imoveis} x R$ 600)`;
  }

  if (isContribuinte) {
    const motivo = regraTeto
      ? 'supera o teto de R$ 288.000 ao ano independentemente do número de imóveis'
      : 'ultrapassa 3 imóveis locados e R$ 240.000 ao ano';

    aluStatus.textContent = 'Contribuinte provável de IBS e CBS na Pessoa Física';
    aluDetail.textContent = `Com ${imoveis} ${imoveis === 1 ? 'imóvel' : 'imóveis'} e receita anual estimada em ${formatBRL(anual)}, você ${motivo}. Na locação tradicional aplica-se redução de 70% na alíquota padrão e, para imóveis residenciais, o redutor social de R$ 600/mês por imóvel.`;
  } else {
    aluStatus.textContent = 'Na faixa de não contribuinte na Pessoa Física';
    aluDetail.textContent = `Com ${imoveis} ${imoveis === 1 ? 'imóvel' : 'imóveis'} e receita anual de ${formatBRL(anual)}, você fica abaixo dos critérios da LC 214 (mais de 3 imóveis e R$ 240 mil/ano, ou acima de R$ 288 mil/ano). Permanece apenas a apuração normal do IRPF no Carnê-Leão.`;
  }
}

if (aluImoveis && aluMensal && aluTipo) {
  aluImoveis.addEventListener('input', updateRentalsSimulation);
  aluMensal.addEventListener('input', updateRentalsSimulation);
  aluTipo.addEventListener('change', updateRentalsSimulation);
  updateRentalsSimulation();
}

// 3. Vitrine em Abas Verticais Laterais com foto contextual
const rentalModalities = {
  residencial: {
    photo: 'assets/imoveis-residencial.jpg',
    alt: 'Fachada moderna de edifício residencial de apartamentos',
    title: 'Locação Residencial',
    enquadramento: 'Cadastro PFAE (30/11/2026) | Redução de 70% + redutor social de R$ 600/mês por imóvel',
    queme:
      'Pessoa física com mais de 3 imóveis distintos locados e receita acima de R$ 240 mil/ano, ou receita anual acima de R$ 288 mil mesmo com menos imóveis, além de pessoas jurídicas locadoras.',
    calculo:
      'Redução de 70% na alíquota padrão de IBS e CBS e desconto de R$ 600 por mês na base de cálculo de cada imóvel residencial locado (atualizado pelo IPCA).',
    verificar:
      'Avaliar se contratos por prazo determinado firmados antes de 16/01/2025 atendem aos requisitos formais para o regime opcional de transição com alíquota de 3,65% sobre a receita bruta.'
  },
  comercial: {
    photo: 'assets/imoveis-comercial.jpg',
    alt: 'Edifícios comerciais corporativos em avenida brasileira',
    title: 'Locação Comercial',
    enquadramento: 'Cadastro PFAE (30/11/2026) | Redução de 70% na alíquota padrão',
    queme:
      'Proprietários PF acima dos limites da LC 214 ou empresas que alugam salas, galpões, lojas e pontos comerciais para outras empresas.',
    calculo:
      'Redução de 70% na alíquota padrão de IBS e CBS sobre a receita da locação comercial (não se aplica o redutor social de R$ 600, restrito a imóveis residenciais).',
    verificar:
      'Conferir se o contrato anterior a 16/01/2025 pode usar o regime opcional de 3,65% e se o inquilino no regime regular utiliza crédito de IBS e CBS na negociação do valor.'
  },
  temporada: {
    photo: 'assets/imoveis-hero.jpg',
    alt: 'Edifícios urbanos modernos à beira do rio em São Paulo',
    title: 'Temporada (até 90 dias)',
    enquadramento: 'Regra análoga à hotelaria | Redução de 40% na alíquota padrão',
    queme:
      'Proprietários PF acima dos limites da lei ou empresas que locam imóveis por períodos curtos de até 90 dias (inclusive via plataformas digitais).',
    calculo:
      'Recebe o tratamento da categoria de hotelaria na LC 214/2025, com redução de 40% na alíquota padrão de IBS e CBS, carga superior à locação residencial longa.',
    verificar:
      'Separar contabilmente locações curtas e longas, revisar o controle de receitas por plataforma e comparar na planilha Pessoa Física x PJ.'
  },
  holding: {
    photo: 'assets/imoveis-comercial.jpg',
    alt: 'Torres corporativas representando gestão patrimonial e holding',
    title: 'Holding Patrimonial / PJ',
    enquadramento: 'Regime empresarial | Planejamento global de renda, consumo e sucessão',
    queme:
      'Famílias, investidores e empresas patrimonialistas que já operam ou avaliam transferir imóveis para uma Pessoa Jurídica administradora de bens próprios.',
    calculo:
      'Além de IRPJ e CSLL (que giram entre 11,33% e 14,53% no Lucro Presumido sobre locação), a PJ apura IBS e CBS com os redutores de 70% ou 40% conforme o tipo de contrato.',
    verificar:
      'Verificar na planilha se a economia no Imposto de Renda, os custos de ITBI na integralização dos imóveis e o planejamento sucessório justificam a estrutura.'
  }
};

const vtabButtons = document.querySelectorAll('.alu-vtab');
const opPhoto = document.getElementById('op-photo');
const opTitle = document.getElementById('op-title');
const opEnquadramento = document.getElementById('op-enquadramento');
const opQueme = document.getElementById('op-queme');
const opCalculo = document.getElementById('op-calculo');
const opVerificar = document.getElementById('op-verificar');
const opCta = document.getElementById('op-cta');
const mensagemInput = document.getElementById('mensagem');

function updateModalityPanel(key) {
  const data = rentalModalities[key];
  if (!data) return;

  vtabButtons.forEach((btn) => {
    const active = btn.dataset.op === key;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  if (opPhoto) {
    opPhoto.src = data.photo;
    opPhoto.alt = data.alt;
  }
  if (opTitle) opTitle.textContent = data.title;
  if (opEnquadramento) opEnquadramento.textContent = data.enquadramento;
  if (opQueme) opQueme.textContent = data.queme;
  if (opCalculo) opCalculo.textContent = data.calculo;
  if (opVerificar) opVerificar.textContent = data.verificar;

  if (opCta) {
    opCta.dataset.selectedOp = data.title;
  }
}

vtabButtons.forEach((btn) => {
  btn.addEventListener('click', () => updateModalityPanel(btn.dataset.op));
});

if (opCta) {
  opCta.addEventListener('click', () => {
    const chosen = opCta.dataset.selectedOp || 'Locação Residencial';
    if (mensagemInput) {
      mensagemInput.value = `Quero marcar uma consulta sobre tributação de aluguéis na modalidade: ${chosen}.`;
    }
  });
}

updateModalityPanel('residencial');

// 4. Envio do formulário para o WhatsApp de Sergio Lima
const proposalForm = document.getElementById('proposal-form');
const formFeedback = document.getElementById('form-feedback');

if (proposalForm && formFeedback) {
  proposalForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const nome = document.getElementById('nome')?.value.trim();
    const cidade = document.getElementById('cidade')?.value.trim();
    const perfil = document.getElementById('perfil-imoveis')?.value;
    const faixa = document.getElementById('faixa-aluguel')?.value;
    const mensagem = document.getElementById('mensagem')?.value.trim();

    if (!nome || !cidade) {
      formFeedback.textContent = 'Informe seu nome e sua cidade ou empresa para iniciar o atendimento.';
      return;
    }

    const lines = [
      `Olá, Sergio Lima. Meu nome é ${nome} (${cidade}).`,
      `Quero tirar dúvidas e marcar uma consulta sobre Aluguéis na Reforma Tributária.`,
      `Perfil principal: ${perfil}.`,
      `Receita anual aproximada: ${faixa}.`
    ];

    if (mensagem) {
      lines.push(`Detalhes: ${mensagem}`);
    }

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    formFeedback.textContent = 'Mensagem pronta. Abrindo o WhatsApp para falar com Sergio Lima.';
    window.open(whatsappUrl, 'whatsapp_sergio');
  });
}

// 5. Marcador real de visitas para a página de Aluguéis (visitantes liberados 1x por sessão; dono bloqueado)
(function initRentalsVisitCounter() {
  const valueEl = document.getElementById('visit-value');
  if (!valueEl) return;

  const OWNER_KEY = 'sergio_lima_owner_ignore_visits';
  const SESSION_KEY = 'sergio_lima_alugueis_visit_counted_session';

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
  const endpoint = shouldCount
    ? '/api/visitas?pagina=alugueis&modo=contar'
    : '/api/visitas?pagina=alugueis&modo=ler';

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
