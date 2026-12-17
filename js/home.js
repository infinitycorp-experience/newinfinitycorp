/* ========================================================
   SCRIPTS DA PÁGINA HOME (js/home.js) - InfinityCorp
   ======================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // --------------------------------------------------------
  // 1. HUB INTERATIVO (HERO)
  // --------------------------------------------------------
  const hubNodesContainer = document.getElementById('hubNodes');
  const nodes = document.querySelectorAll('.hub-node');
  let closeTimeout = null;

  if (hubNodesContainer && nodes.length > 0) {
    nodes.forEach(node => {
      const lineId = node.getAttribute('data-line');
      const nodeColor = node.getAttribute('data-color') || '#38bdf8';
      const lineEl = document.getElementById(lineId);

      node.addEventListener('mouseenter', () => {
        clearTimeout(closeTimeout);
        nodes.forEach(n => { if (n !== node) n.classList.remove('is-active'); });
        node.classList.add('is-active');
        hubNodesContainer.classList.add('is-hovering');

        document.querySelectorAll('.hub-line').forEach(l => {
          l.classList.remove('active');
          l.style.stroke = '';
          l.style.filter = '';
        });

        if (lineEl) {
          lineEl.classList.add('active');
          lineEl.style.stroke = nodeColor;
          lineEl.style.filter = `drop-shadow(0 0 8px ${nodeColor})`;
        }
      });

      node.addEventListener('mouseleave', () => {
        closeTimeout = setTimeout(() => {
          node.classList.remove('is-active');
          hubNodesContainer.classList.remove('is-hovering');
          if (lineEl) {
            lineEl.classList.remove('active');
            lineEl.style.stroke = '';
            lineEl.style.filter = '';
          }
        }, 350);
      });
    });
  }

  // --------------------------------------------------------
  // 2. CONTADORES ANIMADOS (STATS)
  // --------------------------------------------------------
  const counters = document.querySelectorAll('.counter');
  if (counters.length > 0) {
    const animateCounter = (counter) => {
      const target = +counter.getAttribute('data-target');
      const duration = 2000;
      const start = performance.now();
      const update = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.floor(eased * target).toLocaleString('pt-BR');
        if (progress < 1) requestAnimationFrame(update);
      };
      requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
  }

  // --------------------------------------------------------
  // 3. CARROSSEL DE MARCAS
  // --------------------------------------------------------
  const track = document.getElementById('brandsTrack');
  if (track) {
    const brandItems = track.querySelectorAll('.brand-item');
    const updateActiveBrand = () => {
      const center = window.innerWidth / 2;
      brandItems.forEach((item) => {
        const itemRect = item.getBoundingClientRect();
        const itemCenter = itemRect.left + itemRect.width / 2;
        const distance = Math.abs(center - itemCenter);
        if (distance < 100) item.classList.add('active');
        else item.classList.remove('active');
      });
    };

    const animateBrands = () => {
      updateActiveBrand();
      requestAnimationFrame(animateBrands);
    };
    animateBrands();
  }

  // --------------------------------------------------------
  // 4. VANTAGENS: TROCA DE FOTO NO HOVER
  // --------------------------------------------------------
  const advItems = document.querySelectorAll('.adv-item');
  const advFeaturedImg = document.getElementById('advFeaturedImg');
  const advOverlayTag = document.getElementById('advOverlayTag');

  if (advItems.length > 0) {
    advItems.forEach(item => {
      item.addEventListener('mouseenter', () => {
        advItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');

        const imgSrc = item.getAttribute('data-img');
        const title = item.querySelector('.adv-item__title')?.innerText || '';

        if (advFeaturedImg) {
          advFeaturedImg.style.opacity = '0.3';
          setTimeout(() => {
            advFeaturedImg.src = imgSrc;
            advFeaturedImg.style.opacity = '1';
          }, 150);
        }
        if (advOverlayTag && title) {
          const span = advOverlayTag.querySelector('span');
          if (span) span.innerText = title;
        }
      });
    });
  }

  // --------------------------------------------------------
  // 5. ATENDIMENTO: PÍLULAS + DESENHO SVG ISOMÉTRICO
  // --------------------------------------------------------
  const isoSvgBox = document.getElementById('isoSvgBox');
  const methContentBox = document.getElementById('methContentBox');
  const methPills = document.querySelectorAll('.meth-pill');

  if (isoSvgBox && methContentBox && methPills.length > 0) {
    const methodologyData = {
      1: {
        badge: "ETAPA 01 - AUDITORIA TÉCNICA",
        title: "Diagnóstico Completo do Parque",
        desc: "Realizamos uma análise presencial detalhada de todos os computadores, servidores e multifuncionais da sua empresa, identificando gargalos, custos ocultos e pontos críticos de falha.",
        features: [
          "Mapeamento de inventário e obsolescência de hardwares",
          "Análise de custos com consumíveis e quebras recorrentes",
          "Identificação de vulnerabilidades de segurança e rede"
        ],
        svg: `<svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="150,30 270,100 150,170 30,100" stroke="#dc2626" stroke-width="2.5" fill="rgba(220,38,38,0.05)" class="iso-draw-line" />
          <polygon points="30,100 150,170 150,250 30,180" stroke="#dc2626" stroke-width="2" fill="rgba(15,23,42,0.05)" class="iso-draw-line" />
          <polygon points="270,100 150,170 150,250 270,180" stroke="#dc2626" stroke-width="2" fill="rgba(15,23,42,0.1)" class="iso-draw-line" />
          <circle cx="150" cy="100" r="32" stroke="#dc2626" stroke-width="3" stroke-dasharray="6 4" class="iso-draw-line"/>
          <line x1="172" y1="122" x2="205" y2="155" stroke="#dc2626" stroke-width="4" stroke-linecap="round" class="iso-draw-line"/>
          <circle cx="150" cy="100" r="10" fill="#dc2626"/>
        </svg>`
      },
      2: {
        badge: "ETAPA 02 - INTELIGÊNCIA OPERACIONAL",
        title: "Análise de Volumetria & Gargalos",
        desc: "Com dados reais de uso e fluxo das equipes, calculamos com precisão as necessidades de processamento, impressão e mobilidade, garantindo a eliminação total de ociosidade.",
        features: [
          "Estudo de bilhetagem e volume mensal de impressões",
          "Dimensionamento de memória e processamento para cada setor",
          "Previsão de crescimento sem necessidade de compras futuras"
        ],
        svg: `<svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="150,30 270,100 150,170 30,100" stroke="#dc2626" stroke-width="2" fill="rgba(220,38,38,0.03)" class="iso-draw-line" />
          <polygon points="80,120 110,105 110,170 80,185" stroke="#dc2626" stroke-width="2" fill="rgba(220,38,38,0.2)" class="iso-draw-line"/>
          <polygon points="135,90 165,75 165,170 135,185" stroke="#dc2626" stroke-width="2.5" fill="rgba(220,38,38,0.4)" class="iso-draw-line"/>
          <polygon points="190,60 220,45 220,170 190,185" stroke="#dc2626" stroke-width="3" fill="#dc2626" class="iso-draw-line"/>
          <line x1="95" y1="112" x2="205" y2="52" stroke="#f59e0b" stroke-width="3" stroke-dasharray="4 4" class="iso-draw-line"/>
        </svg>`
      },
      3: {
        badge: "ETAPA 03 - ROLLOUT E ATIVAÇÃO",
        title: "Implantação & Setup Completo",
        desc: "Nossa equipe técnica própria cuida de toda a logística, entrega, instalação física, cabeamento e configuração de softwares corporativos sem interromper a rotina de trabalho.",
        features: [
          "Rollout ágil e padronizado em todas as estações de trabalho",
          "Configuração de bilhetagem e cotas departamentais",
          "Treinamento prático para os usuários e suporte imediato"
        ],
        svg: `<svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="150,40 260,105 150,170 40,105" stroke="#dc2626" stroke-width="2" fill="rgba(220,38,38,0.05)" class="iso-draw-line"/>
          <polygon points="100,120 180,75 220,95 140,140" stroke="#dc2626" stroke-width="2" fill="#0f172a" class="iso-draw-line"/>
          <polygon points="140,140 220,95 220,105 140,150" stroke="#dc2626" stroke-width="2" fill="#dc2626" class="iso-draw-line"/>
          <circle cx="150" cy="180" r="25" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 5" class="iso-draw-line"/>
          <path d="M140 180 L148 188 L162 172" stroke="#22c55e" stroke-width="3" stroke-linecap="round" class="iso-draw-line"/>
        </svg>`
      },
      4: {
        badge: "ETAPA 04 - CONTINUIDADE OPERACIONAL",
        title: "Gestão Proativa & SLA Rigoroso",
        desc: "Mais de 1.500 manutenções preventivas mensais para garantir que sua operação nunca pare. Tempo de atendimento presencial em até 4 horas com substituição rápida de peças.",
        features: [
          "SLA presencial de até 4 horas para chamados críticos",
          "Envio automatizado de suprimentos e toners antes de acabar",
          "Relatórios mensais de volumetria e redução comprovada de custos"
        ],
        svg: `<svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="150,30 270,100 150,170 30,100" stroke="#dc2626" stroke-width="2" fill="rgba(220,38,38,0.05)" class="iso-draw-line" />
          <path d="M150 70 L210 100 V160 C210 200 150 230 150 230 C150 230 90 200 90 160 V100 Z" stroke="#dc2626" stroke-width="3" fill="rgba(220,38,38,0.15)" class="iso-draw-line"/>
          <path d="M130 140 L145 155 L175 125" stroke="#22c55e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="iso-draw-line"/>
        </svg>`
      }
    };

    const renderMethodology = (step) => {
      const data = methodologyData[step];
      isoSvgBox.innerHTML = data.svg;
      methContentBox.innerHTML = `
        <span class="meth-step-badge">${data.badge}</span>
        <h3 class="meth-step-title">${data.title}</h3>
        <p class="meth-step-desc">${data.desc}</p>
        <div class="meth-features">
          ${data.features.map(f => `
            <div class="meth-feature-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              <span>${f}</span>
            </div>
          `).join('')}
        </div>
        <a href="contato.html" class="meth-btn">Solicitar Diagnóstico Gratuito →</a>
      `;
    };

    renderMethodology(1);

    methPills.forEach(pill => {
      pill.addEventListener('click', () => {
        methPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        const step = pill.getAttribute('data-step');
        renderMethodology(step);
      });
    });
  }

  // --------------------------------------------------------
  // 6. CARREGAMENTO DINÂMICO DO FOOTER
  // --------------------------------------------------------
  const footerContainer = document.getElementById('footer-container');
  if (footerContainer) {
    fetch('footer.html')
      .then(r => r.text())
      .then(html => { footerContainer.innerHTML = html; })
      .catch(() => {});
  }

});
