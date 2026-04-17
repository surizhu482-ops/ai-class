import { courses, experiments, courseContent } from './data/courses.js';
import { icons } from './icons.js';

/* ———————————————————————————————————————————————
   1. 注入所有 data-icon 指定的 SVG 图标（替代 emoji）
   ——————————————————————————————————————————————— */
function hydrateIcons(root = document) {
  root.querySelectorAll('[data-icon]').forEach((el) => {
    if (el.dataset.iconReady === '1') return;
    const key = el.dataset.icon;
    if (!icons[key]) return;
    const hasText = (el.textContent || '').trim().length > 0;
    if (hasText) {
      el.insertAdjacentHTML('beforeend', icons[key]());
    } else {
      el.innerHTML = icons[key]();
    }
    el.dataset.iconReady = '1';
  });
}

/* ———————————————————————————————————————————————
   2. 渲染 AI 科技教育 - 课程内容 4 阶段 + 实验项目清单（可展开）
   ——————————————————————————————————————————————— */
function renderCourseContent() {
  const host = document.getElementById('course-content');
  if (!host) return;
  host.innerHTML = courseContent
    .map(
      (c) => `
      <article class="cc-card">
        <div class="cc-step">${c.step}</div>
        <h4 class="cc-title">${c.title}</h4>
        <div class="cc-sub">${c.subtitle}</div>
        <ul class="cc-points">
          ${c.points.map((p) => `<li>${p}</li>`).join('')}
        </ul>
      </article>`
    )
    .join('');
}

function renderExperiments() {
  const host = document.getElementById('exp-list');
  if (!host) return;
  host.innerHTML = experiments
    .map((e, i) => {
      const id = `exp-panel-${i + 1}`;
      return `
      <li class="exp-item">
        <button class="exp-row" type="button"
                aria-expanded="false" aria-controls="${id}">
          <span class="exp-num">${e.num}</span>
          <span class="exp-main">
            <span class="exp-name">${e.name}</span>
            <span class="exp-teaser">${e.desc}</span>
          </span>
          <span class="exp-tag">${e.tag ?? ''}</span>
          <span class="exp-caret" data-icon="chevronDown" aria-hidden="true"></span>
        </button>
        <div class="exp-panel" id="${id}" role="region">
          <div class="exp-panel-inner">
            <ul class="exp-highlights">
              ${(e.highlights ?? []).map((h) => `<li>${h}</li>`).join('')}
            </ul>
          </div>
        </div>
      </li>`;
    })
    .join('');
  hydrateIcons(host);
  initExpAccordion(host);
}

function initExpAccordion(host) {
  host.addEventListener('click', (e) => {
    const row = e.target.closest('.exp-row');
    if (!row) return;
    const item = row.closest('.exp-item');
    const expanded = row.getAttribute('aria-expanded') === 'true';
    row.setAttribute('aria-expanded', String(!expanded));
    item.classList.toggle('open', !expanded);
  });
}

function initExpWrap() {
  const wrap = document.getElementById('exp-wrap');
  const toggle = wrap?.querySelector('.exp-toggle');
  const label = toggle?.querySelector('.exp-toggle-label');
  const hint = toggle?.querySelector('.exp-toggle-hint');
  if (!wrap || !toggle) return;

  const labelOpen = '收起实验项目清单';
  const labelClose = '查看实验项目清单';
  const hintOpen = '共 7 个实验项目 · 点击任一项查看详情';
  const hintClose = '共 7 个实验项目 · 点击展开';

  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    wrap.classList.toggle('open', !expanded);
    if (label) label.textContent = !expanded ? labelOpen : labelClose;
    if (hint)  hint.textContent  = !expanded ? hintOpen  : hintClose;
  });
}

/* ———————————————————————————————————————————————
   3. 渲染 AI 个性学习 - 课程卡 + 筛选
   ——————————————————————————————————————————————— */
function renderCourses(cat = 'all') {
  const host = document.getElementById('course-cards');
  if (!host) return;
  const list = cat === 'all' ? courses : courses.filter((c) => c.cat === cat);
  host.innerHTML = list
    .map((c) => {
      const n = c.bc.slice(1);
      const style = `background: var(--c-tint-${n}); color: var(--c-mark-${n});`;
      return `
      <article class="ccard" tabindex="0">
        <div class="ccard-head" style="${style}">
          <span class="bdot" style="background: var(--c-mark-${n});"></span>
          ${c.badge}
        </div>
        <h4 class="ccard-title">${c.title}</h4>
        <div class="ccard-foot">
          <span>${c.level}</span>
        </div>
      </article>`;
    })
    .join('');
  hydrateIcons(host);
}

function initFilters() {
  const filters = document.getElementById('filters');
  if (!filters) return;
  filters.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter');
    if (!btn) return;
    filters.querySelectorAll('.filter').forEach((x) => x.classList.remove('active'));
    btn.classList.add('active');
    renderCourses(btn.dataset.cat);
  });
}

/* ———————————————————————————————————————————————
   4. 实验现场照片 · 点击放大 lightbox
   ——————————————————————————————————————————————— */
function initSciLightbox() {
  const box = document.getElementById('sci-lightbox');
  if (!box) return;
  const img = box.querySelector('img');
  const caption = box.querySelector('figcaption');
  const closeBtn = box.querySelector('.lightbox-close');

  const open = (src, text) => {
    if (img) { img.src = src; img.alt = text || ''; }
    if (caption) caption.textContent = text || '';
    box.classList.add('show');
    box.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    box.classList.remove('show');
    box.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.sci-photo').forEach((btn) => {
    btn.addEventListener('click', () => {
      open(btn.dataset.src, btn.dataset.caption);
    });
  });
  closeBtn?.addEventListener('click', close);
  box.addEventListener('click', (e) => { if (e.target === box) close(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && box.classList.contains('show')) close();
  });
}

/* ———————————————————————————————————————————————
   5. 总览卡整张可点击 → 平滑滚动到对应 section
   ——————————————————————————————————————————————— */
function initOvCardsJump() {
  document.querySelectorAll('.ov-card[data-jump]').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      const target = document.querySelector(card.dataset.jump);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/* ———————————————————————————————————————————————
   6. 滚动进场（IntersectionObserver）
   ——————————————————————————————————————————————— */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || !els.length) {
    els.forEach((el) => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  els.forEach((el) => io.observe(el));
}

/* ———————————————————————————————————————————————
   7. 当前 section 在 nav 中高亮（可选增强）
   ——————————————————————————————————————————————— */
function initActiveNav() {
  const sections = ['s1', 's2', 's3', 's4'].map((id) => document.getElementById(id)).filter(Boolean);
  const links = new Map();
  document.querySelectorAll('.nav-link').forEach((a) => {
    const id = a.getAttribute('href').slice(1);
    if (id) links.set(id, a);
  });
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const link = links.get(entry.target.id);
        if (!link) return;
        if (entry.isIntersecting) {
          links.forEach((l) => l.style.color = '');
          link.style.color = 'var(--c-ink)';
        }
      });
    },
    { threshold: 0.35 }
  );
  sections.forEach((sec) => io.observe(sec));
}

/* ———————————————————————————————————————————————
   Boot
   ——————————————————————————————————————————————— */
document.addEventListener('DOMContentLoaded', () => {
  hydrateIcons();
  renderCourseContent();
  renderExperiments();
  initExpWrap();
  renderCourses('all');
  initFilters();
  initSciLightbox();
  initOvCardsJump();
  initReveal();
  initActiveNav();
});
