(() => {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ------------------------------------------------------------------------
     1. Hydrate All Sections from SITE_CONFIG
     ------------------------------------------------------------------------ */
  function hydrateHeroAndProfile() {
    $('#navBrand').textContent = cfg.navBrand || cfg.brandName;
    $('#heroRole').textContent = cfg.heroRole;
    $('#heroTagline').textContent = cfg.heroTagline;
    $('#heroSub').textContent = cfg.heroSub;
    $('#heroImg').src = cfg.heroImage;
    $('#profileImg').src = cfg.profileImage;
    $('#profileHeading').textContent = cfg.fullTitle;

    // Animated character-by-character display title + twinkle sparks
    const titleEl = $('#heroTitle');
    titleEl.setAttribute('aria-label', cfg.brandName);
    titleEl.innerHTML = '';
    Array.from(cfg.brandName).forEach((ch, idx) => {
      const span = document.createElement('span');
      span.className = ch === ' ' ? 'ch space' : 'ch';
      span.style.setProperty('--i', idx);
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      titleEl.appendChild(span);
    });
    ['s1', 's2'].forEach((cls) => {
      const sp = document.createElement('span');
      sp.className = `spark ${cls}`;
      sp.setAttribute('aria-hidden', 'true');
      sp.textContent = '✦';
      titleEl.appendChild(sp);
    });

    $('#profileBio').innerHTML = cfg.bioParagraphs.map((p) => `<p>${p}</p>`).join('');
  }

  function hydrateMarquee() {
    const track = $('#marqueeTrack');
    const items = [...cfg.partners, ...cfg.partners];
    track.innerHTML = items
      .map(
        (p) => `
      <div class="partner-badge">
        <strong>${p.name}</strong>
        <span>${p.sub}</span>
      </div>`
      )
      .join('');
  }

  function hydrateMcHub() {
    const mosaic = $('#tvMosaic');
    if (mosaic && cfg.tvHighlights) {
      const labels = ['BẢN TIN DU LỊCH', 'TTV · TRỰC TIẾP', 'TTV · DẪN SÓNG', 'TTV · 70 NĂM'];
      mosaic.innerHTML = cfg.tvHighlights
        .map(
          (ph, idx) => `
        <button type="button" class="tv-tile" data-tv-index="${idx}" aria-label="${ph.caption}">
          <img src="${ph.src}" alt="${ph.caption}" />
          <span class="tv-cap">${labels[idx] || 'TTV'}</span>
        </button>`
        )
        .join('');
    }

    const pillars = $('#mcPillars');
    if (pillars && cfg.mcPillars) {
      pillars.innerHTML = cfg.mcPillars
        .map(
          (item) => `
        <article class="srv-card mc-pillar-card reveal reveal-up">
          <div class="srv-thumb">
            <img src="${item.image}" alt="${item.title}" ${item.pos ? `style="object-position:${item.pos}"` : ''} />
            <span class="srv-tag">${item.tag}</span>
          </div>
          <div class="srv-body">
            <h3>${item.title}</h3>
            <p class="srv-desc">${item.desc}</p>
            <ul class="srv-list">
              ${item.bullets.map((b) => `<li>${b}</li>`).join('')}
            </ul>
            <div class="srv-foot">
              <span class="srv-meta">Hà Nội · Thanh Hóa · Toàn quốc</span>
              <a href="#lien-he" class="srv-btn" data-preselect="${item.preselect}">Booking ngay</a>
            </div>
          </div>
        </article>`
        )
        .join('');
    }
  }

  function hydrateServices() {
    const grid = $('#servicesGrid');
    grid.innerHTML = cfg.services
      .map(
        (s) => `
      <article class="srv-card reveal reveal-up" data-category="${s.category}">
        <div class="srv-thumb">
          <img src="${s.image}" alt="${s.title}" ${s.pos ? `style="object-position:${s.pos}"` : ''} decoding="async" />
          <span class="srv-tag">${s.tag}</span>
        </div>
        <div class="srv-body">
          <h3>${s.title}</h3>
          <p class="srv-desc">${s.desc}</p>
          <ul class="srv-list">
            ${s.bullets.map((b) => `<li>${b}</li>`).join('')}
          </ul>
          <div class="srv-foot">
            <span class="srv-meta">${s.meta}</span>
            <a href="#lien-he" class="srv-btn" data-preselect="${s.preselect}">${s.cta}</a>
          </div>
        </div>
      </article>`
      )
      .join('');
  }

  function playSvg() {
    return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>`;
  }

  function hydrateShowreel() {
    const container = $('#showreelContainer');
    container.innerHTML = cfg.showreels
      .map((group) => {
        const extraCount = Math.max(0, group.reels.length - 4);
        return `
        <div class="reel-group reveal reveal-up" data-group="${group.id}">
          <h3 class="reel-heading">${group.heading}</h3>

          <div class="g-single" role="button" tabindex="0"
               data-video-title="${group.featured.title}"
               data-video-sub="${group.featured.subtitle}"
               data-video-thumb="${group.featured.thumb}"
               data-video-url="${group.featured.videoUrl || ''}"
               data-video-badge="${group.featured.badge || 'SHOWREEL THỰC TẾ'}"
               data-youtube="${group.featured.youtubeId || ''}"
               data-tiktok="${group.featured.tiktokId || ''}">
            <img src="${group.featured.thumb}" alt="${group.featured.title}" ${group.featured.pos ? `style="object-position:${group.featured.pos}"` : ''} />
            <div class="play" aria-hidden="true">${playSvg()}</div>
            <div class="g-single-cap">
              <div>
                <strong>${group.featured.title}</strong>
                <span>${group.featured.subtitle}</span>
              </div>
            </div>
          </div>

          <div class="g-reels">
            ${group.reels
              .map(
                (r, idx) => `
              <div class="reel-card ${idx >= 4 ? 'extra-reel' : ''}" role="button" tabindex="0"
                   data-video-title="${r.title}"
                   data-video-sub="${r.tag}"
                   data-video-thumb="${r.thumb}"
                   data-video-url="${r.videoUrl || ''}"
                   data-video-badge="${r.tag}"
                   data-youtube="${r.youtubeId || ''}"
                   data-tiktok="${r.tiktokId || ''}">
                <img src="${r.thumb}" alt="${r.title}" ${r.pos ? `style="object-position:${r.pos}"` : ''} />
                <div class="play" aria-hidden="true">${playSvg()}</div>
                <div class="cap">
                  <strong>${r.title}</strong>
                  <span>${r.tag}</span>
                </div>
              </div>`
              )
              .join('')}
          </div>

          ${
            extraCount > 0
              ? `<div class="reels-more-wrap">
                   <button type="button" class="reels-more" data-extra="${extraCount}">
                     <span class="reels-more-txt">Xem thêm ${extraCount} video</span>
                     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
                   </button>
                 </div>`
              : ''
          }
        </div>`;
      })
      .join('');
  }

  function hydrateEvents() {
    const list = $('#eventsList');
    const rmSub = $('#roadmapEvents');

    rmSub.innerHTML = cfg.events
      .map((ev) => `<li><a href="#${ev.id}" data-ev="${ev.id}">${ev.shortTitle}</a></li>`)
      .join('');

    list.innerHTML = cfg.events
      .map((ev, eIdx) => {
        if (ev.layout === 'stagger' || ev.layout === 'skew') {
          const doubled = [...ev.photos, ...ev.photos];
          const trackCls = ev.layout === 'skew' ? 'gal-track skew-track reverse' : 'gal-track';
          const ribbonTiles = doubled
            .map((ph, idx) => {
              const origIdx = idx % ev.photos.length;
              return `
                <div class="tile in" role="button" tabindex="0"
                     data-ev-index="${eIdx}" data-photo-index="${origIdx}">
                  <img src="${ph.src}" alt="${ph.caption}" />
                  <span class="hint">XEM ẢNH</span>
                </div>`;
            })
            .join('');

          return `
            <article class="event has-bg reveal reveal-up" id="${ev.id}">
              <div class="event-bg" aria-hidden="true">
                <img src="${ev.bg}" alt="" />
              </div>
              <div class="meta">
                <span class="ev-tag">${ev.tag}</span>
                <h3>${ev.title}</h3>
                <p class="desc">${ev.desc}</p>
              </div>
              <div class="gal-track-viewport">
                <div class="${trackCls}">
                  ${ribbonTiles}
                </div>
              </div>
              ${eIdx < cfg.events.length - 1 ? '<div class="ev-end" aria-hidden="true"><span>✦</span></div>' : ''}
            </article>`;
        }

        const galClass = `gal g-${ev.layout}`;
        const tilesHtml = ev.photos
          .map((ph, pIdx) => {
            const styleAttr =
              ev.layout === 'collage'
                ? `style="--x:${ph.x};--y:${ph.y};--w:${ph.w};--ar:${ph.ar};--r:${ph.r};"`
                : '';
            return `
              <div class="tile" ${styleAttr} role="button" tabindex="0"
                   data-ev-index="${eIdx}" data-photo-index="${pIdx}">
                <img src="${ph.src}" alt="${ph.caption}" />
                <span class="hint">XEM ẢNH</span>
              </div>`;
          })
          .join('');

        return `
          <article class="event has-bg reveal reveal-up" id="${ev.id}">
            <div class="event-bg" aria-hidden="true">
              <img src="${ev.bg}" alt="" />
            </div>
            <div class="meta">
              <span class="ev-tag">${ev.tag}</span>
              <h3>${ev.title}</h3>
              <p class="desc">${ev.desc}</p>
            </div>
            <div class="${galClass}">
              ${tilesHtml}
            </div>
            ${eIdx < cfg.events.length - 1 ? '<div class="ev-end" aria-hidden="true"><span>✦</span></div>' : ''}
          </article>`;
      })
      .join('');
  }

  function hydrateTestimonials() {
    const grid = $('#testimonialsGrid');
    const items = [...cfg.testimonials, ...cfg.testimonials];
    grid.className = 'quotes-viewport reveal reveal-up';
    grid.innerHTML = `
      <div class="quotes-track">
        ${items
          .map(
            (t) => `
          <article class="quote-card">
            <div>
              <div class="quote-mark" aria-hidden="true">“</div>
              <blockquote>${t.quote}</blockquote>
            </div>
            <div class="quote-author">
              <strong>${t.author}</strong>
              <span>${t.role}</span>
            </div>
          </article>`
          )
          .join('')}
      </div>`;

    // Interactive luminous spotlight glow following pointer on hover
    $$('.quote-card', grid).forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
      });
    });
  }

  function hydrateContact() {
    const c = cfg.contact;
    $('#contactLines').innerHTML = `
      <div class="c-line">
        <div class="c-icon" aria-hidden="true">☎</div>
        <div>
          <small>Hotline &amp; Zalo Booking</small>
          <a href="${c.phoneHref}">${c.phoneDisplay}</a>
        </div>
      </div>
      <div class="c-line">
        <div class="c-icon" aria-hidden="true">f</div>
        <div>
          <small>Facebook Chính Thức</small>
          <a href="${c.facebookUrl}" target="_blank" rel="noopener noreferrer">${c.facebookLabel}</a>
        </div>
      </div>
      <div class="c-line">
        <div class="c-icon" aria-hidden="true">♪</div>
        <div>
          <small>Khu vực công tác &amp; Giảng dạy</small>
          <strong>${c.studio}</strong>
        </div>
      </div>
      <div class="c-line">
        <div class="c-icon" aria-hidden="true">◷</div>
        <div>
          <small>Thời gian tiếp nhận</small>
          <strong>${c.hours}</strong>
        </div>
      </div>`;

    $('#socialLinks').innerHTML = c.socials
      .map((s) => `<a class="social-pill" href="${s.url}" target="_blank" rel="noopener noreferrer">${s.label}</a>`)
      .join('');

    $('#mobileContactSummary').innerHTML = `
      <span>Hotline / Zalo: <strong style="color:#e6d3a3">${c.phoneDisplay}</strong></span>
      <span>${c.facebookLabel}</span>`;

    $('#dockZalo').href = c.zaloHref;
    $('#dockPhone').href = c.phoneHref;
  }

  /* ------------------------------------------------------------------------
     2. Scroll Progress, Navbar State & Desktop Roadmap Scroll-Spy
     ------------------------------------------------------------------------ */
  function setupScrollSystem() {
    const rmItems = $$('.rm-item');
    const rmSubLinks = $$('.rm-sub a');
    const rmFill = $('#rmFill');
    const topNavLinks = $$('.nav .links a[href^="#"]');
    const sectionIds = ['profile', 'linh-vuc-mc', 'dao-tao', 'showreel', 'su-kien', 'cam-nhan', 'lien-he'];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    const eventEls = cfg.events.map((ev) => document.getElementById(ev.id)).filter(Boolean);

    function onScroll() {
      const scrollY = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docH > 0 ? Math.min(1, Math.max(0, scrollY / docH)) : 0;

      document.documentElement.style.setProperty('--scroll', progress.toFixed(4));
      document.body.classList.toggle('scrolled', scrollY > 40);

      const triggerY = window.innerHeight * 0.4;
      let activeIdx = -1;
      sections.forEach((sec, idx) => {
        if (sec.getBoundingClientRect().top <= triggerY) activeIdx = idx;
      });
      if (scrollY + window.innerHeight >= document.documentElement.scrollHeight - 48) {
        activeIdx = sections.length - 1;
      }

      const activeId = activeIdx >= 0 ? sections[activeIdx].id : '';

      rmItems.forEach((item, idx) => {
        const isCurrent = item.dataset.target === activeId;
        item.classList.toggle('active', isCurrent);
        item.classList.toggle('passed', activeIdx >= 0 && idx < activeIdx);
        if (item.classList.contains('rm-has-sub')) {
          item.classList.toggle('expanded', activeId === 'su-kien');
        }
      });

      topNavLinks.forEach((a) => {
        const hrefId = a.getAttribute('href').slice(1);
        a.classList.toggle('active', hrefId === activeId);
      });

      if (rmFill) {
        const rmRatio = activeIdx < 0 ? 0 : activeIdx / Math.max(1, sections.length - 1);
        rmFill.style.setProperty('--p', rmRatio.toFixed(3));
      }

      let activeEvId = '';
      if (activeId === 'su-kien') {
        eventEls.forEach((el) => {
          if (el.getBoundingClientRect().top <= window.innerHeight * 0.48) {
            activeEvId = el.id;
          }
        });
        if (!activeEvId && eventEls[0]) activeEvId = eventEls[0].id;
      }
      rmSubLinks.forEach((a) => {
        a.classList.toggle('active', a.dataset.ev === activeEvId);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------------
     3. Bidirectional Elastic Spring Observer, Kinetic Parallax & Section Stepper
     ------------------------------------------------------------------------ */
  function setupObservers() {
    // Profile staged sequence: Portrait (0ms) -> Title (200ms) -> Bio lines (360ms, 540ms, 720ms) -> Milestones (520ms, 680ms, 840ms)
    const profileTitle = $('#profile .title-block');
    if (profileTitle) profileTitle.style.setProperty('--d', '200ms');
    $$('#profileBio p').forEach((p, i) => {
      p.style.setProperty('--d', `${360 + i * 190}ms`);
    });
    $$('#milestonesGrid .ms').forEach((el, i) => {
      el.style.setProperty('--d', `${160 + i * 170}ms`);
    });

    $$('.mc-pillars .srv-card, .services-grid .srv-card').forEach((el, i) => {
      el.classList.add('reveal-pop');
      el.style.setProperty('--d', `${(i % 3) * 140}ms`);
    });
    $$('.quotes-grid .quote-card').forEach((el, i) => {
      el.classList.add('reveal-pop');
      el.style.setProperty('--d', `${i * 140}ms`);
    });
    $$('.tv-mosaic .tv-tile').forEach((el, i) => {
      el.style.setProperty('--d', `${i * 120}ms`);
    });
    $$('.g-reels').forEach((row) => {
      $$('.reel-card', row).forEach((el, i) => {
        el.style.setProperty('--d', `${(i % 4) * 115}ms`);
      });
    });
    $$('.gal').forEach((gal) => {
      $$('.tile', gal).forEach((el, i) => {
        el.style.setProperty('--d', `${i * 130}ms`);
      });
    });
    $$('#contactLines .c-line').forEach((el, i) => {
      el.style.setProperty('--d', `${i * 110}ms`);
    });

    // Trigger when element enters comfortable eye-level zone (-14% from bottom) & replay cleanly when scrolled completely out
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
          } else {
            const r = entry.boundingClientRect;
            const farOff = r.bottom < -80 || r.top > window.innerHeight + 60;
            if (farOff && !entry.target.classList.contains('is-playing')) {
              entry.target.classList.remove('in');
            }
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -14% 0px' }
    );

    $$('.reveal, .bio p, .ring, .tile, .tv-tile, .reel-card, .g-single, .c-line, .ms').forEach((el) => io.observe(el));

    const heroPhotoImg = $('#heroImg');
    const eventBgs = $$('.event-bg img');
    let ticking = false;
    function updateParallax() {
      ticking = false;
      const sy = window.scrollY;
      if (heroPhotoImg && sy < window.innerHeight * 1.4) {
        heroPhotoImg.style.transform = `translate3d(0, ${(sy * 0.14).toFixed(1)}px, 0) scale(1.03)`;
      }
      const vh = window.innerHeight;
      eventBgs.forEach((img) => {
        const rect = img.parentElement.getBoundingClientRect();
        if (rect.bottom > -100 && rect.top < vh + 100) {
          const offset = ((rect.top - vh * 0.5) / vh) * 36;
          img.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.1)`;
        }
      });
    }
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateParallax);
        }
      },
      { passive: true }
    );
    updateParallax();

    // Smart Section-by-Section Elastic Jump (ArrowDown/ArrowUp, Stepper Buttons & Hero 1-Flick)
    const hopIds = [
      'top',
      'profile',
      'linh-vuc-mc',
      'dao-tao',
      'showreel',
      ...cfg.events.map((ev) => ev.id),
      'cam-nhan',
      'lien-he'
    ];
    const hopTargets = hopIds.map((id) => document.getElementById(id)).filter(Boolean);
    let isHopping = false;

    function smoothElasticScrollTo(targetY, duration = 760) {
      const startY = window.scrollY;
      const delta = targetY - startY;
      if (Math.abs(delta) < 4) return;
      isHopping = true;
      const startTime = performance.now();
      // Gentle overshoot-free fast-start smooth ease for crisp section hops
      function easeOutQuint(t) {
        return 1 - Math.pow(1 - t, 4.2);
      }
      function frame(now) {
        const p = Math.min(1, (now - startTime) / duration);
        window.scrollTo(0, startY + delta * easeOutQuint(p));
        if (p < 1) {
          requestAnimationFrame(frame);
        } else {
          setTimeout(() => {
            isHopping = false;
          }, 90);
        }
      }
      requestAnimationFrame(frame);
    }

    function hopBy(dir) {
      if (isHopping || document.body.classList.contains('lb-open')) return;
      const curY = window.scrollY;
      let curIdx = 0;
      hopTargets.forEach((el, i) => {
        const top = el.getBoundingClientRect().top + curY;
        if (top <= curY + 140) curIdx = i;
      });
      const nextIdx = Math.max(0, Math.min(hopTargets.length - 1, curIdx + dir));
      const targetEl = hopTargets[nextIdx];
      if (!targetEl) return;
      const offset = targetEl.id === 'top' ? 0 : 68;
      const destY = Math.max(0, targetEl.getBoundingClientRect().top + curY - offset);
      smoothElasticScrollTo(destY);
    }

    const stepPrev = $('#stepPrev');
    const stepNext = $('#stepNext');
    if (stepPrev) stepPrev.addEventListener('click', () => hopBy(-1));
    if (stepNext) stepNext.addEventListener('click', () => hopBy(1));

    // Keyboard ArrowDown / ArrowUp / PageDown / PageUp smooth hop between showcases
    window.addEventListener('keydown', (e) => {
      if (document.body.classList.contains('lb-open')) return;
      const tag = (document.activeElement?.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        hopBy(1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        hopBy(-1);
      }
    });

    // Hero 1-scroll-flick jump directly into Profile for instant kinetic wow-factor
    let heroWheelLock = false;
    window.addEventListener(
      'wheel',
      (e) => {
        if (isHopping || heroWheelLock || document.body.classList.contains('lb-open')) return;
        if (window.scrollY < 40 && e.deltaY > 24 && hopTargets[1]) {
          e.preventDefault();
          heroWheelLock = true;
          const destY = Math.max(0, hopTargets[1].getBoundingClientRect().top + window.scrollY - 68);
          smoothElasticScrollTo(destY, 780);
          setTimeout(() => {
            heroWheelLock = false;
          }, 850);
        }
      },
      { passive: false }
    );
  }

  /* ------------------------------------------------------------------------
     4. Mobile Menu, Filter Tabs, Showreel Expand, Preselect Booking
     ------------------------------------------------------------------------ */
  function setupInteractions() {
    const burger = $('#burgerBtn');
    const mmenu = $('#mobileMenu');
    const mclose = $('#mobileClose');

    function setMenu(open) {
      mmenu.classList.toggle('open', open);
      mmenu.setAttribute('aria-hidden', String(!open));
      burger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    }

    burger.addEventListener('click', () => setMenu(true));
    mclose.addEventListener('click', () => setMenu(false));
    $$('.mmenu-links a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

    const pills = $$('.filter-pill');
    const cards = $$('#servicesGrid .srv-card');
    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const filter = pill.dataset.filter;
        pills.forEach((p) => {
          p.classList.toggle('active', p === pill);
          p.setAttribute('aria-selected', String(p === pill));
        });
        cards.forEach((card) => {
          const match = filter === 'all' || card.dataset.category === filter;
          card.classList.toggle('hidden', !match);
        });
      });
    });

    $$('.reels-more').forEach((btn) => {
      btn.addEventListener('click', () => {
        const group = btn.closest('.reel-group');
        const expanded = group.classList.toggle('show-all');
        const extra = btn.dataset.extra;
        $('.reels-more-txt', btn).textContent = expanded ? 'Thu gọn bớt' : `Xem thêm ${extra} video`;
      });
    });

    const selectEl = $('#fService');
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-preselect]');
      if (!trigger || !selectEl) return;
      const val = trigger.dataset.preselect;
      const opt = Array.from(selectEl.options).find((o) => o.value === val);
      if (opt) selectEl.value = val;
    });
  }

  /* ------------------------------------------------------------------------
     5. Photo Lightbox & Video Showreel Modal
     ------------------------------------------------------------------------ */
  function setupModals() {
    const lb = $('#lightbox');
    const lbImg = $('#lbImg');
    const lbCaption = $('#lbCaption');
    const lbCounter = $('#lbCounter');
    const lbClose = $('#lbClose');
    const lbPrev = $('#lbPrev');
    const lbNext = $('#lbNext');

    let currentPhotos = [];
    let currentIdx = 0;

    function renderLightbox() {
      const item = currentPhotos[currentIdx];
      if (!item) return;
      lbImg.src = item.src;
      lbImg.alt = item.caption;
      lbCaption.textContent = item.caption;
      lbCounter.textContent = `${currentIdx + 1} / ${currentPhotos.length}`;
    }

    function openLightboxList(photos, idx) {
      currentPhotos = photos || [];
      currentIdx = idx || 0;
      renderLightbox();
      lb.classList.add('open');
      lb.setAttribute('aria-hidden', 'false');
      document.body.classList.add('lb-open');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      lb.classList.remove('open');
      lb.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('lb-open');
      document.body.style.overflow = '';
    }

    function stepLightbox(delta) {
      if (!currentPhotos.length) return;
      currentIdx = (currentIdx + delta + currentPhotos.length) % currentPhotos.length;
      renderLightbox();
    }

    $$('.tv-tile[data-tv-index]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openLightboxList(cfg.tvHighlights || [], Number(btn.dataset.tvIndex));
      });
    });

    document.addEventListener('click', (e) => {
      const tile = e.target.closest('.tile[data-ev-index]');
      if (tile) {
        const ev = cfg.events[Number(tile.dataset.evIndex)];
        openLightboxList(ev?.photos || [], Number(tile.dataset.photoIndex));
        return;
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const tile = document.activeElement?.closest?.('.tile[data-ev-index]');
        if (tile) {
          e.preventDefault();
          const ev = cfg.events[Number(tile.dataset.evIndex)];
          openLightboxList(ev?.photos || [], Number(tile.dataset.photoIndex));
          return;
        }
        const tvTile = document.activeElement?.closest?.('.tv-tile[data-tv-index]');
        if (tvTile) {
          e.preventDefault();
          openLightboxList(cfg.tvHighlights || [], Number(tvTile.dataset.tvIndex));
        }
      }
    });

    lbClose.addEventListener('click', closeLightbox);
    lbPrev.addEventListener('click', () => stepLightbox(-1));
    lbNext.addEventListener('click', () => stepLightbox(1));
    lb.addEventListener('click', (e) => {
      if (e.target === lb) closeLightbox();
    });

    // Inline Lightweight Video Player (mounts YouTube / TikTok / Facebook directly inside the rounded card frame!)
    let activeCard = null;

    function buildEmbedSrc(el) {
      const ytId = (el.dataset.youtube || '').trim();
      const ttId = (el.dataset.tiktok || '').trim();
      const url = (el.dataset.videoUrl || '').trim();

      if (ytId) {
        return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(ytId)}?autoplay=1&rel=0&modestbranding=1`;
      }
      if (ttId) {
        return `https://www.tiktok.com/embed/v2/${encodeURIComponent(ttId)}`;
      }
      if (url && (url.includes('facebook.com/reel/') || url.includes('facebook.com/') && url.includes('/videos/'))) {
        return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&autoplay=true&t=0`;
      }
      return '';
    }

    function stopInlinePlayer() {
      if (!activeCard) return;
      const box = $('.inline-player', activeCard);
      if (box) box.remove();
      activeCard.classList.remove('is-playing');
      activeCard = null;
    }

    function playInlineInCard(card) {
      const embedSrc = buildEmbedSrc(card);
      if (!embedSrc) {
        // Fallback to preview modal for channel links (e.g. YouTube/TikTok profile URLs without a single video ID)
        openVideo(card);
        return;
      }

      if (activeCard === card) return;
      stopInlinePlayer();

      const title = card.dataset.videoTitle || 'Showreel MC Kiều Anh';
      const externalUrl = card.dataset.videoUrl || 'https://www.facebook.com/mckieuanh';

      const wrap = document.createElement('div');
      wrap.className = 'inline-player';
      wrap.innerHTML = `
        <div class="inline-player-bar">
          <a class="ip-btn" href="${externalUrl}" target="_blank" rel="noopener noreferrer" title="Mở video gốc">Gốc ↗</a>
          <button type="button" class="ip-btn ip-close" aria-label="Đóng trình phát">&times;</button>
        </div>
        <iframe src="${embedSrc}" title="${title}" loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen></iframe>`;

      $('.ip-close', wrap).addEventListener('click', (ev) => {
        ev.stopPropagation();
        stopInlinePlayer();
      });

      card.classList.add('is-playing');
      card.appendChild(wrap);
      activeCard = card;
    }

    // Video Modal (fallback for channel cards)
    const vModal = $('#videoModal');
    const vClose = $('#vidClose');
    const vPreview = $('#vidPreview');
    const vIframeWrap = $('#vidIframeWrap');
    const vThumb = $('#vidThumb');
    const vBadge = $('#vidBadge');
    const vTitle = $('#vidTitle');
    const vSub = $('#vidSub');
    const vExtLink = $('#vidExternalLink');
    const vBookCta = $('#vidBookCta');

    function openVideo(el) {
      const title = el.dataset.videoTitle || 'Showreel MC Kiều Anh';
      const sub = el.dataset.videoSub || '';
      const thumb = el.dataset.videoThumb || './assets/kieuanh-edited/ttv-dulich.jpg';
      const videoUrl = (el.dataset.videoUrl || 'https://www.facebook.com/mckieuanh').trim();
      const badge = el.dataset.videoBadge || 'VIDEO THỰC TẾ · MC KIỀU ANH';
      const ytId = (el.dataset.youtube || '').trim();

      if (ytId) {
        vPreview.hidden = true;
        vIframeWrap.hidden = false;
        vIframeWrap.innerHTML = `<iframe class="vid-embed" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(
          ytId
        )}?autoplay=1&rel=0" title="${title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
      } else {
        vIframeWrap.hidden = true;
        vIframeWrap.innerHTML = '';
        vPreview.hidden = false;
        vThumb.src = thumb;
        vThumb.alt = title;
        vBadge.textContent = badge;
        vTitle.textContent = title;
        vSub.textContent = sub || 'Thước phim thực tế trích xuất từ kênh chính thức của BTV / MC Kiều Anh.';
        vExtLink.href = videoUrl;
        if (videoUrl.includes('youtube.com')) {
          vExtLink.innerHTML = 'Xem kênh YouTube @mckieuanh &rarr;';
        } else if (videoUrl.includes('tiktok.com')) {
          vExtLink.innerHTML = 'Xem kênh TikTok @mckieuanh &rarr;';
        } else {
          vExtLink.innerHTML = 'Xem video gốc trên Facebook &rarr;';
        }
      }

      vModal.classList.add('open');
      vModal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('lb-open');
      document.body.style.overflow = 'hidden';
    }

    function closeVideo() {
      vModal.classList.remove('open');
      vModal.setAttribute('aria-hidden', 'true');
      vIframeWrap.innerHTML = '';
      document.body.classList.remove('lb-open');
      document.body.style.overflow = '';
    }

    if (vBookCta) vBookCta.addEventListener('click', closeVideo);

    document.addEventListener('click', (e) => {
      if (e.target.closest('.inline-player')) return;
      const vidTrigger = e.target.closest('[data-video-title]');
      if (vidTrigger) playInlineInCard(vidTrigger);
    });

    vClose.addEventListener('click', closeVideo);
    vModal.addEventListener('click', (e) => {
      if (e.target === vModal) closeVideo();
    });

    window.addEventListener('keydown', (e) => {
      if (lb.classList.contains('open')) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') stepLightbox(-1);
        if (e.key === 'ArrowRight') stepLightbox(1);
      } else if (vModal.classList.contains('open') && e.key === 'Escape') {
        closeVideo();
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Booking Form Handler
     ------------------------------------------------------------------------ */
  function setupForm() {
    const form = $('#bookingForm');
    const status = $('#formStatus');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#fName').value.trim();
      const phone = $('#fPhone').value.trim();
      const service = $('#fService').value;

      if (!name || !phone) {
        status.className = 'form-status err';
        status.textContent = 'Vui lòng nhập đầy đủ Họ tên và Số điện thoại / Zalo để MC Kiều Anh liên hệ lại nhé.';
        return;
      }

      status.className = 'form-status ok';
      status.innerHTML = `Cảm ơn <strong>${name}</strong>! Yêu cầu <strong>${service}</strong> đã được ghi nhận. MC Kiều Anh sẽ liên hệ qua số <strong>${phone}</strong> (hoặc bạn có thể gọi/Zalo trực tiếp <strong>0968 244 971</strong>).`;
      form.reset();
    });
  }

  /* Init */
  hydrateHeroAndProfile();
  hydrateMarquee();
  hydrateMcHub();
  hydrateServices();
  hydrateShowreel();
  hydrateEvents();
  hydrateTestimonials();
  hydrateContact();
  setupScrollSystem();
  setupObservers();
  setupInteractions();
  setupModals();
  setupForm();
})();
