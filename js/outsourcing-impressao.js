/* ========================================================
   ESTILOS - PÁGINA OUTSOURCING DE IMPRESSÃO
   InfinityCorp
   ======================================================== */

/* 1. HERO DA PÁGINA */
.page-hero {
  position: relative;
  padding: 120px 0 80px;
  background: radial-gradient(circle at 75% 30%, rgba(2, 132, 199, 0.45), #0b1120 80%),
              url('../img/hero/fundo-hero.webp') center/cover no-repeat;
  color: #ffffff;
  overflow: hidden;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  color: #94a3b8;
  margin-bottom: 20px;
}

.breadcrumb a {
  color: #cbd5e1;
  text-decoration: none;
  transition: color 0.2s;
}

.breadcrumb a:hover {
  color: var(--blue-primary, #0284c7);
}

.breadcrumb .current {
  color: var(--orange-primary, #f97316);
  font-weight: 600;
}

.page-hero__content {
  max-width: 820px;
}

.page-hero__title {
  font-family: 'Montserrat', sans-serif;
  font-size: 3rem;
  font-weight: 900;
  line-height: 1.15;
  margin: 18px 0 16px;
  color: #ffffff;
}

.page-hero__title span {
  color: var(--orange-primary, #f97316);
}

.page-hero__desc {
  font-size: 1.15rem;
  line-height: 1.7;
  color: #cbd5e1;
  margin-bottom: 30px;
}

.page-hero__actions {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.btn-outline-white {
  background: transparent;
  color: #ffffff;
  border: 1.5px solid rgba(255, 255, 255, 0.35);
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.25s ease;
}

.btn-outline-white:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: #ffffff;
  transform: translateY(-2px);
}

/* 2. SEÇÃO 1: SOLUÇÃO INTELIGENTE (PRINT 1) */
.section-intelligent {
  padding: 90px 0;
  background: #f8fafc;
}

.intelligent__grid {
  display: grid;
  grid-template-columns: 1fr 1.35fr;
  gap: 50px;
  align-items: center;
}

.lead-accent-box {
  display: flex;
  gap: 16px;
  margin-bottom: 18px;
}

.lead-accent-bar {
  width: 5px;
  border-radius: 4px;
  background: linear-gradient(180deg, #f97316, #ef4444);
  flex-shrink: 0;
}

.intelligent__title {
  font-family: 'Montserrat', sans-serif;
  font-size: 2.2rem;
  font-weight: 800;
  line-height: 1.25;
  color: #0f172a;
}

.intelligent__subtitle {
  color: #64748b;
  font-size: 1.05rem;
  line-height: 1.7;
  margin-bottom: 24px;
}

.btn-text-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--blue-primary, #0284c7);
  font-weight: 700;
  text-decoration: none;
  font-size: 1rem;
  transition: gap 0.2s ease;
}

.btn-text-link:hover {
  gap: 10px;
  color: #0369a1;
}

.intelligent__cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.card-feature {
  background: #ffffff;
  padding: 32px 26px;
  border-radius: 16px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.05);
  transition: all 0.3s ease;
}

.card-feature:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 35px -10px rgba(15, 23, 42, 0.12);
  border-color: #cbd5e1;
}

.card-feature__icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: #fff7ed;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
}

.card-feature__icon svg {
  width: 24px;
  height: 24px;
  stroke: #f97316;
  stroke-width: 2.2;
  fill: none;
}

.card-feature__title {
  font-family: 'Montserrat', sans-serif;
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.35;
  color: #ea580c;
  margin-bottom: 12px;
}

.card-feature__text {
  color: #475569;
  font-size: 0.95rem;
  line-height: 1.65;
}

/* 3. SEÇÃO 2: 4 BENEFÍCIOS (PRINT 2) */
.section-benefits {
  padding: 95px 0;
  background: #ffffff;
}

.section-header-center {
  text-align: center;
  max-width: 780px;
  margin: 0 auto 55px;
}

.section-header-center .pill-badge {
  margin: 0 auto 12px;
}

.benefits__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.benefit-card {
  background: #ffffff;
  padding: 36px 24px;
  border-radius: 18px;
  border: 1.5px solid #f1f5f9;
  box-shadow: 0 10px 30px -10px rgba(15, 23, 42, 0.06);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: all 0.3s ease;
}

.benefit-card:hover {
  transform: translateY(-8px);
  border-color: #0284c7;
  box-shadow: 0 22px 40px -12px rgba(2, 132, 199, 0.18);
}

.benefit-card__icon {
  width: 64px;
  height: 64px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 22px;
  transition: transform 0.3s ease;
}

.benefit-card:hover .benefit-card__icon {
  transform: scale(1.1);
}

.benefit-card__icon svg {
  width: 32px;
  height: 32px;
  fill: none;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.icon--orange { background: #fff7ed; }
.icon--orange svg { stroke: #f97316; }

.icon--blue { background: #f0f9ff; }
.icon--blue svg { stroke: #0284c7; }

.icon--green { background: #ecfdf5; }
.icon--green svg { stroke: #10b981; }

.icon--red { background: #fef2f2; }
.icon--red svg { stroke: #ef4444; }

.benefit-card__title {
  font-family: 'Montserrat', sans-serif;
  font-size: 1.2rem;
  font-weight: 800;
  color: #0f172a;
  margin-bottom: 12px;
}

.benefit-card__text {
  color: #64748b;
  font-size: 0.95rem;
  line-height: 1.6;
}

/* 4. SEÇÃO 3: MARCAS LÍDERES (PRINT 3) */
.section-brands-showcase {
  padding: 90px 0;
  background: #f8fafc;
  border-top: 1px solid #e2e8f0;
}

.brands-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.brand-card {
  background: #ffffff;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  box-shadow: 0 8px 20px -6px rgba(15, 23, 42, 0.05);
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
}

.brand-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 18px 35px -8px rgba(15, 23, 42, 0.12);
  border-color: #cbd5e1;
}

.brand-card__media {
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ffffff;
  padding: 24px;
  border-bottom: 1px solid #f1f5f9;
}

.brand-card__media img {
  max-width: 130px;
  max-height: 55px;
  object-fit: contain;
  filter: grayscale(10%);
  transition: filter 0.3s ease, transform 0.3s ease;
}

.brand-card:hover .brand-card__media img {
  filter: grayscale(0%);
  transform: scale(1.05);
}

.brand-card__body {
  padding: 24px 20px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.brand-card__title {
  font-family: 'Montserrat', sans-serif;
  font-size: 1.2rem;
  font-weight: 800;
  color: #0f172a;
  margin-bottom: 10px;
}

.brand-card__desc {
  color: #64748b;
  font-size: 0.9rem;
  line-height: 1.6;
  margin-bottom: 18px;
  flex-grow: 1;
}

.brand-card__link {
  color: var(--blue-primary, #0284c7);
  font-weight: 700;
  font-size: 0.85rem;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: gap 0.2s;
}

.brand-card__link:hover {
  gap: 8px;
  color: #0369a1;
}

/* 5. SEÇÃO 4: CTA FINAL */
.service-cta {
  padding: 70px 0 90px;
  background: #ffffff;
}

.service-cta__box {
  background: radial-gradient(circle at 80% 20%, rgba(2, 132, 199, 0.4), #0b1120 85%),
              url('../img/hero/fundo-hero.webp') center/cover no-repeat;
  border-radius: 24px;
  padding: 55px 50px;
  color: #ffffff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 30px;
  box-shadow: 0 25px 50px -15px rgba(2, 132, 199, 0.25);
}

.service-cta__content h2 {
  font-family: 'Montserrat', sans-serif;
  font-size: 2rem;
  font-weight: 800;
  line-height: 1.3;
  margin: 12px 0 8px;
}

.service-cta__content p {
  color: #94a3b8;
  font-size: 1.05rem;
}

/* RESPONSIVIDADE */
@media (max-width: 1024px) {
  .benefits__grid,
  .brands-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .intelligent__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .page-hero__title {
    font-size: 2.3rem;
  }
  .intelligent__cards,
  .benefits__grid,
  .brands-grid {
    grid-template-columns: 1fr;
  }
  .service-cta__box {
    flex-direction: column;
    text-align: center;
    padding: 40px 24px;
  }
}
