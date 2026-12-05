(() => {
  'use strict';

  const FALLBACK_DATA = {
    destination: {
      id: 'mussoorie',
      name: 'Mussoorie',
      region: 'Uttarakhand, India',
      currency_symbol: '₹'
    },
    zones: [
      { zone_id: 'mall-road', name: 'Mall Road', coords: '30.45°N 78.08°E' },
      { zone_id: 'landour', name: 'Landour', coords: '30.46°N 78.10°E' },
      { zone_id: 'gun-hill', name: 'Gun Hill', coords: '30.45°N 78.08°E' },
      { zone_id: 'camels-back', name: "Camel's Back", coords: '30.45°N 78.08°E' },
      { zone_id: 'george-everest', name: 'George Everest', coords: '30.46°N 78.02°E' },
      { zone_id: 'cloud-end', name: 'Cloud End', coords: '30.47°N 78.02°E' },
      { zone_id: 'dalai-hills', name: 'Dalai Hills', coords: '30.46°N 78.04°E' },
      { zone_id: 'kempty-falls', name: 'Kempty Falls', coords: '30.49°N 78.04°E' },
      { zone_id: 'jharipani', name: 'Jharipani', coords: '30.42°N 78.08°E' },
      { zone_id: 'dhanaulti', name: 'Dhanaulti', coords: '30.43°N 78.24°E' }
    ],
    ticker_zones: ['landour', 'mall-road', 'cloud-end', 'george-everest', 'kempty-falls', 'dhanaulti'],
    seasons: [
      {
        id: 'spring-summer',
        label: 'Spring & Summer · Mar–Jun',
        short_label: 'Spring & Summer',
        months: [3, 4, 5, 6],
        weather: '15°C – 28°C · Clear sunny mornings, crisp evening breeze',
        crowd_level: 'High (Peak May–Jun)',
        best_activities: [
          'Early-morning Kempty Falls before 09:00',
          'Shaded deodar walks through Landour & Cloud End',
          "Golden-hour stroll along Camel's Back Road",
          'Full-day scooter ride to Dhanaulti pine ridges'
        ],
        local_tip: 'Avoid driving onto Mall Road after 11:00 in May–June; rent a two-wheeler or walk up to Landour via Picture Palace early in the morning.'
      },
      {
        id: 'monsoon',
        label: 'Monsoon · Jul–Sep',
        short_label: 'Monsoon',
        months: [7, 8, 9],
        weather: '14°C – 22°C · Rolling mist, dramatic showers, lush emerald ridges',
        crowd_level: 'Low · Quietest stays & open cafes',
        best_activities: [
          'Slow cafe mornings at Char Dukan & Landour Bakehouse',
          'Watching Jharipani Falls in full flow from safe ledges',
          'Steaming Garhwali thalis & Tibetan thukpa on misty evenings',
          'Heritage church walks & quiet library-side reading'
        ],
        local_tip: 'Keep morning plans flexible for mist shifts, wear grippy footwear on steep wet paths, and check highway advisories before long rides.'
      },
      {
        id: 'autumn-winter',
        label: 'Autumn & Winter · Oct–Feb',
        short_label: 'Autumn & Winter',
        months: [10, 11, 12, 1, 2],
        weather: '1°C – 16°C · Razor-sharp visibility, frosty mornings, rare Jan snow',
        crowd_level: 'Moderate (Busy Dec 24–Jan 2)',
        best_activities: [
          "Witnessing the rare Winter-Line sunset horizon from Camel's Back & Landour (~17:30)",
          'Clear snow-capped Garhwal Himalayan views from George Everest Peak',
          'Hot chocolate & freshly baked pies in Landour',
          'Quiet afternoon hikes to Dalai Hills & Happy Valley'
        ],
        local_tip: "Reach Landour or Camel's Back by 16:45 between November and January to catch the crimson-amber Winter-Line illusion before dusk drops."
      }
    ],
    places: [],
    experiences: [],
    guides: [],
    planner_config: {
      styles: [
        {
          id: 'classic',
          label: 'Classic Mussoorie & Landour',
          short_title: 'Classic Ridge & Landour',
          image: 'assets/images/planner-default.webp',
          alt: 'Morning mist rolling across Mussoorie valley ridges',
          place_ids: ['mall-road', 'landour', 'gun-hill', 'camels-back', 'george-everest', 'kempty-falls']
        },
        {
          id: 'offbeat',
          label: 'Offbeat & Hidden Gems',
          short_title: 'Hidden Trails & Waterfalls',
          image: 'assets/images/place-cloud-end.webp',
          alt: 'Quiet oak forest viewpoint at Cloud End',
          place_ids: ['cloud-end', 'dalai-hills', 'jharipani', 'heritage-churches', 'camels-back', 'landour']
        },
        {
          id: 'adventure',
          label: 'Adventure & Dhanaulti Ride',
          short_title: 'Ridge Treks & Dhanaulti',
          image: 'assets/images/place-dhanaulti.webp',
          alt: 'Pine ridge road stretching toward Dhanaulti',
          place_ids: ['george-everest', 'dhanaulti', 'gun-hill', 'cloud-end', 'kempty-falls']
        },
        {
          id: 'food',
          label: 'Food & Slow Travel',
          short_title: 'Garhwali & Cafe Trail',
          image: 'assets/images/exp-landour-bakehouse.webp',
          alt: 'Warm pastries and coffee in Landour',
          place_ids: ['mall-road', 'landour', 'camels-back', 'heritage-churches', 'dalai-hills']
        },
        {
          id: 'custom',
          label: 'Custom Mix',
          short_title: 'Balanced Local Mix',
          image: 'assets/images/place-landour.webp',
          alt: 'Colonial pine lanes and ridge views in Landour',
          place_ids: ['mall-road', 'landour', 'george-everest', 'dalai-hills', 'jharipani', 'cloud-end', 'dhanaulti']
        }
      ],
      budgets: [
        {
          id: 'backpacker',
          label: 'Backpacker Hostel',
          per_person_per_day_inr: 1400,
          stay_note: 'Hostel dorms (goStops, The Hosteller, Shalom, Zostel) + scooter rental + local street & cafe eats'
        },
        {
          id: 'budget',
          label: 'Budget Hotel (₹1.5k–3k/night)',
          per_person_per_day_inr: 2400,
          stay_note: 'Mall Road hotel (₹1,500–₹3,000/night shared) + scooter/rickshaw + Garhwali thalis & cafe stops'
        },
        {
          id: 'midrange',
          label: 'Mid-Range Comfort',
          per_person_per_day_inr: 4200,
          stay_note: 'Heritage/ridge hotel or verified Landour homestay + dedicated cab/scooter + curated dining at Rokeby & Landour'
        }
      ]
    }
  };

  let appData = FALLBACK_DATA;
  let lenis = null;
  let placesHorizontalTween = null;
  let placesScrollTrigger = null;
  let placeImgTriggers = [];
  let activeFilter = 'all';
  let activeGuideIndex = 0;
  let guideTimerId = null;
  let guideBarTween = null;
  let journalInView = false;
  let journalPaused = false;
  let activeLightboxTrigger = null;
  let activeLightboxMedia = null;
  let lastEstimateValue = 14400;
  let motionActive = false;
  let filtersWired = false;
  let lightboxWired = false;

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobileViewport = () =>
    window.matchMedia && window.matchMedia('(max-width: 768px)').matches;
  const isTabletOrMobile = () =>
    window.matchMedia && window.matchMedia('(max-width: 980px)').matches;
  const isFinePointer = () =>
    window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function hasMotionLibs() {
    return Boolean(
      window.gsap &&
      window.ScrollTrigger &&
      window.SplitText &&
      window.Flip &&
      window.Observer
    );
  }

  async function loadDestinationData() {
    try {
      const response = await fetch('./data/mussoorie.json', { cache: 'no-cache' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const parsed = await response.json();
      if (parsed && parsed.destination) {
        appData = parsed;
      }
    } catch (err) {
      console.warn('Using inline fallback destination data:', err.message);
      appData = FALLBACK_DATA;
    }
  }

  /* ========================================================================
     IST CLOCK & LIVE ZONE TICKER
     ======================================================================== */
  function startClockAndTicker() {
    const heroClock = document.getElementById('hero-clock');
    const menuClock = document.getElementById('menu-clock');
    const tickerEl = document.getElementById('hero-ticker-zone');

    const updateClock = () => {
      try {
        const now = new Date();
        const ist = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        }).format(now);
        const text = `IST ${ist}`;
        if (heroClock) heroClock.textContent = text;
        if (menuClock) menuClock.textContent = text;
      } catch {
        // Ignore Intl fallback issues
      }
    };

    updateClock();
    setInterval(updateClock, 15000);

    const tickerIds = appData.ticker_zones || ['landour', 'mall-road', 'cloud-end', 'george-everest', 'kempty-falls', 'dhanaulti'];
    const zoneMap = new Map((appData.zones || []).map((z) => [z.zone_id, z]));
    const tickerItems = tickerIds
      .map((id) => zoneMap.get(id))
      .filter(Boolean)
      .map((z) => `${z.name} · ${z.coords}`);

    if (tickerEl && tickerItems.length > 0) {
      let idx = 0;
      tickerEl.textContent = tickerItems[0];
      setInterval(() => {
        idx = (idx + 1) % tickerItems.length;
        tickerEl.textContent = tickerItems[idx];
      }, 3600);
    }
  }

  /* ========================================================================
     MOBILE MENU (with Escape + Focus Restore)
     ======================================================================== */
  function initMobileMenu() {
    const toggle = document.getElementById('menu-toggle');
    const menu = document.getElementById('mobile-menu');
    const closeBtn = document.getElementById('menu-close');
    if (!toggle || !menu) return;

    const links = Array.from(menu.querySelectorAll('.menu__link'));
    let isMenuOpen = false;

    const openMenu = () => {
      isMenuOpen = true;
      menu.hidden = false;
      requestAnimationFrame(() => {
        if (isMenuOpen) menu.classList.add('is-open');
      });
      toggle.setAttribute('aria-expanded', 'true');
      document.body.classList.add('is-locked');
      if (lenis) lenis.stop();
      if (closeBtn) closeBtn.focus();
    };

    const closeMenu = (restoreFocus = true) => {
      if (!isMenuOpen && menu.hidden) return;
      isMenuOpen = false;
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('is-locked');
      if (lenis) lenis.start();
      const delay = prefersReducedMotion() ? 0 : 450;
      setTimeout(() => {
        if (!isMenuOpen) {
          menu.hidden = true;
        }
      }, delay);
      if (restoreFocus) toggle.focus();
    };

    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      if (expanded) closeMenu(true);
      else openMenu();
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => closeMenu(true));
    }

    links.forEach((link) => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        closeMenu(false);
        if (href && href.startsWith('#') && lenis) {
          e.preventDefault();
          const target = document.querySelector(href);
          if (target) lenis.scrollTo(target);
        }
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !menu.hidden) {
        e.preventDefault();
        closeMenu(true);
      }
    });
  }

  /* ========================================================================
     SMOOTH ANCHOR LINKS (Lenis-aware)
     ======================================================================== */
  function initAnchorNavigation() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      if (anchor.classList.contains('menu__link')) return;
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        if (lenis) {
          e.preventDefault();
          lenis.scrollTo(target, { offset: 0 });
        }
      });
    });
  }

  /* ========================================================================
     SECTION 04 · SEASONAL SELECTOR TABS
     ======================================================================== */
  function initSeasonalTabs() {
    const tabs = Array.from(document.querySelectorAll('.season-tab'));
    const panel = document.getElementById('season-panel');
    const weatherEl = document.getElementById('season-weather');
    const crowdEl = document.getElementById('season-crowd');
    const activitiesEl = document.getElementById('season-activities');
    const tipEl = document.getElementById('season-tip');
    if (!tabs.length || !panel) return;

    const seasonMap = new Map((appData.seasons || []).map((s) => [s.id, s]));

    const selectSeason = (seasonId, focusTab = false) => {
      const data = seasonMap.get(seasonId);
      if (!data) return;

      tabs.forEach((tab) => {
        const active = tab.dataset.season === seasonId;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        if (active) {
          panel.setAttribute('aria-labelledby', tab.id);
          if (focusTab) tab.focus();
        }
      });

      if (weatherEl) weatherEl.textContent = data.weather;
      if (crowdEl) crowdEl.textContent = data.crowd_level;
      if (tipEl) tipEl.textContent = data.local_tip;
      if (activitiesEl) {
        activitiesEl.innerHTML = data.best_activities.map((item) => `<li>${item}</li>`).join('');
      }
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => selectSeason(tab.dataset.season));
      tab.addEventListener('keydown', (e) => {
        let nextIdx = -1;
        if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = tabs.length - 1;
        if (nextIdx >= 0) {
          e.preventDefault();
          selectSeason(tabs[nextIdx].dataset.season, true);
        }
      });
    });
  }

  /* ========================================================================
     SECTION 05 · PLACES GALLERY FILTERING & MOTION
     ======================================================================== */
  function updatePlacesCounter(progress, visibleCount) {
    const counterEl = document.getElementById('places-counter');
    const fillEl = document.getElementById('places-progress-fill');
    const total = Math.max(1, visibleCount);
    const current = Math.min(total, Math.max(1, Math.round(progress * (total - 1)) + 1));
    if (counterEl) {
      counterEl.textContent = `${String(current).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    }
    if (fillEl) {
      const pct = total === 1 ? 100 : Math.max(7, progress * 100);
      fillEl.style.width = `${pct.toFixed(1)}%`;
    }
  }

  function rebuildPlacesScrollTrigger() {
    const section = document.getElementById('places-gallery');
    const viewport = document.getElementById('places-viewport');
    const track = document.getElementById('places-track');
    if (!section || !viewport || !track) return;

    const visibleCards = Array.from(track.querySelectorAll('.place-card:not(.is-hidden)'));
    updatePlacesCounter(0, visibleCards.length);

    if (placesScrollTrigger) {
      placesScrollTrigger.kill();
      placesScrollTrigger = null;
    }
    placeImgTriggers.forEach((st) => st.kill());
    placeImgTriggers = [];
    if (placesHorizontalTween) {
      placesHorizontalTween.kill();
      placesHorizontalTween = null;
    }

    gsap.set(track, { x: 0 });
    gsap.set(visibleCards, { y: 0, rotation: 0 });
    visibleCards.forEach((card) => {
      const img = card.querySelector('.place-card__media img');
      if (img) gsap.set(img, { clearProps: 'transform' });
    });

    if (isMobileViewport()) {
      viewport.scrollLeft = 0;
      return;
    }

    if (!motionActive) return;

    const maxScroll = Math.max(0, track.scrollWidth - viewport.clientWidth + 48);
    if (maxScroll <= 0) {
      updatePlacesCounter(1, visibleCards.length);
      return;
    }

    placesHorizontalTween = gsap.to(track, {
      x: -maxScroll,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${maxScroll}`,
        pin: true,
        scrub: 0.85,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          updatePlacesCounter(self.progress, visibleCards.length);
        }
      }
    });
    placesScrollTrigger = placesHorizontalTween.scrollTrigger;

    visibleCards.forEach((card) => {
      const img = card.querySelector('.place-card__media img');
      if (!img) return;
      const tween = gsap.fromTo(
        img,
        { xPercent: -8, scale: 1.12 },
        {
          xPercent: 8,
          scale: 1.12,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            containerAnimation: placesHorizontalTween,
            start: 'left right',
            end: 'right left',
            scrub: true
          }
        }
      );
      if (tween.scrollTrigger) placeImgTriggers.push(tween.scrollTrigger);
    });
  }

  function initPlacesFilters() {
    if (filtersWired) return;
    const pills = Array.from(document.querySelectorAll('.filter-pill'));
    const track = document.getElementById('places-track');
    if (!pills.length || !track) return;
    filtersWired = true;

    const cards = Array.from(track.querySelectorAll('.place-card'));

    const applyFilter = (filterKey) => {
      activeFilter = filterKey;
      pills.forEach((pill) => {
        const active = pill.dataset.filter === filterKey;
        pill.classList.toggle('is-active', active);
        pill.setAttribute('aria-pressed', String(active));
      });

      let visibleCount = 0;
      cards.forEach((card) => {
        const cats = (card.dataset.categories || '').split(',').map((s) => s.trim());
        const show = filterKey === 'all' || cats.includes(filterKey);
        card.classList.toggle('is-hidden', !show);
        if (show) visibleCount += 1;
      });

      updatePlacesCounter(0, visibleCount);

      if (motionActive && window.ScrollTrigger) {
        rebuildPlacesScrollTrigger();
        window.ScrollTrigger.refresh();
      }
    };

    pills.forEach((pill) => {
      pill.addEventListener('click', () => applyFilter(pill.dataset.filter || 'all'));
    });
  }

  /* ========================================================================
     SECTION 08 · LIGHTBOX (GSAP Flip + Static Fallback + Focus Trap)
     ======================================================================== */
  function initLightbox() {
    if (lightboxWired) return;
    const lightbox = document.getElementById('lightbox');
    const stage = document.getElementById('lightbox-stage');
    const closeBtn = document.getElementById('lightbox-close');
    const titleEl = document.getElementById('lightbox-title');
    const subEl = document.getElementById('lightbox-sub');
    const descEl = document.getElementById('lightbox-desc');
    const triggers = Array.from(document.querySelectorAll('.exp-card__trigger'));
    if (!lightbox || !stage || !triggers.length) return;
    lightboxWired = true;

    const expMap = new Map((appData.experiences || []).map((e) => [e.id, e]));

    const openLightbox = (trigger) => {
      const card = trigger.closest('.exp-card');
      const media = trigger.querySelector('.exp-card__media');
      if (!card || !media) return;

      const expId = card.dataset.expId;
      const expData = expMap.get(expId);
      const cardTitle = trigger.querySelector('.exp-card__title')?.textContent || '';
      const cardSub = trigger.querySelector('.exp-card__sub')?.textContent || '';

      if (titleEl) titleEl.textContent = expData ? expData.title : cardTitle;
      if (subEl) subEl.textContent = expData ? expData.subtitle : 'Mussoorie Experience';
      if (descEl) descEl.textContent = expData ? expData.description : cardSub;

      activeLightboxTrigger = trigger;
      activeLightboxMedia = media;

      if (motionActive && window.Flip) {
        const state = window.Flip.getState(media);
        lightbox.hidden = false;
        stage.appendChild(media);
        window.Flip.from(state, {
          duration: 0.65,
          ease: 'expo.inOut',
          absolute: true,
          scale: true
        });
      } else {
        const clone = media.cloneNode(true);
        stage.innerHTML = '';
        stage.appendChild(clone);
        lightbox.hidden = false;
      }

      document.body.classList.add('is-locked');
      if (lenis) lenis.stop();
      if (closeBtn) closeBtn.focus();
    };

    const closeLightbox = () => {
      if (lightbox.hidden) return;
      const media = activeLightboxMedia;
      const trigger = activeLightboxTrigger;

      if (motionActive && window.Flip && media && trigger && stage.contains(media)) {
        const state = window.Flip.getState(media);
        trigger.prepend(media);
        lightbox.hidden = true;
        window.Flip.from(state, {
          duration: 0.55,
          ease: 'expo.inOut',
          absolute: true,
          scale: true
        });
      } else {
        stage.innerHTML = '';
        lightbox.hidden = true;
      }

      document.body.classList.remove('is-locked');
      if (lenis) lenis.start();
      if (trigger) trigger.focus();
      activeLightboxMedia = null;
      activeLightboxTrigger = null;
    };

    triggers.forEach((trigger) => {
      trigger.addEventListener('click', () => openLightbox(trigger));
    });

    lightbox.querySelectorAll('[data-lightbox-close], #lightbox-close').forEach((el) => {
      el.addEventListener('click', closeLightbox);
    });

    document.addEventListener('keydown', (e) => {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'Tab' && closeBtn) {
        // Simple focus trap inside single-focus-control dialog
        e.preventDefault();
        closeBtn.focus();
      }
    });
  }

  /* ========================================================================
     SECTION 10 · LOCAL GUIDES TABS & POSTCARD
     ======================================================================== */
  function renderGuide(index, animateText) {
    const guides = appData.guides && appData.guides.length ? appData.guides : [
      {
        id: 'independent',
        tab_num: '01',
        tab_label: 'Explore Independently',
        title: 'Self-Guided Routes & Local Timing',
        stamp: 'SELF-GUIDED · 2005M',
        image: 'assets/images/guide-independent.webp',
        alt: 'Solo traveler with printed pocket map and journal overlooking pine valley',
        summary: 'Designed for confident wanderers: move on your own clock using two-wheelers, quiet pedestrian loops, and offline-ready timing windows.',
        highlights: [
          'Beat crowds by hitting Kempty or Cloud End before 09:00',
          "Park at Picture Palace or Library and walk Mall Road & Camel's Back",
          'Save offline pins for Cloud End Viewpoint Original and Jharipani trail'
        ],
        daily_fee_inr: 0
      },
      {
        id: 'heritage',
        tab_num: '02',
        tab_label: 'Landour & Colonial Heritage Guide',
        title: "Char Dukan, St. Paul's & Landour Walk",
        stamp: 'HERITAGE · EST. 1823',
        image: 'assets/images/guide-heritage.webp',
        alt: 'Misty colonial stone lane beneath towering deodar trees in Landour',
        summary: "Walk the 19th-century cantonment lanes with a local storyteller unpacking St. Paul's Church, Sister Bazaar, Ruskin Bond's haunts, and surveyor history.",
        highlights: [
          '3.5-hour slow heritage loop from Clock Tower through Sister Bazaar',
          "Stories behind St. Paul's Church (1840) & Christ Church (1836)",
          'Private terrace access tips & Winter-Line photography angles'
        ],
        daily_fee_inr: 1200
      },
      {
        id: 'offbeat',
        tab_num: '03',
        tab_label: 'Hidden Gems & Waterfall Trail Guide',
        title: 'Cloud End, Dalai Hills & Quiet Cascades',
        stamp: 'OFFBEAT · FOREST TRAIL',
        image: 'assets/images/guide-offbeat.webp',
        alt: 'Sunlit mountain forest trail winding toward a quiet waterfall',
        summary: 'Step off the tourist circuit with a local trail companion linking old Dehradun bridle paths, monastery ridges, and lesser-known forest clearings.',
        highlights: [
          'Safe trailhead navigation to Jharipani Falls',
          'Quiet morning walk from Happy Valley to Dalai Hills Monastery',
          'Oak-forest ridge loop around Cloud End & Park Estate'
        ],
        daily_fee_inr: 1400
      },
      {
        id: 'culinary',
        tab_num: '04',
        tab_label: 'Garhwali Food & Cafe Trail Guide',
        title: 'Mall Road Classics to Landour Bakeries',
        stamp: 'CULINARY · PAHADI KITCHEN',
        image: 'assets/images/guide-culinary.webp',
        alt: 'Traditional mountain kitchen counter and freshly brewed hillside tea',
        summary: 'Taste Mussoorie through family-run counters—from morning omelettes and Garhwali seasonal greens to Tibetan momos and wood-fired Landour bakes.',
        highlights: [
          'Curated tasting route: Lovely Omelette, Chic Chocolate & Kalsang',
          'Sit-down Garhwali thali introduction with local grain stories',
          'Afternoon coffee & pastry pairing at Char Dukan and Sister Bazaar'
        ],
        daily_fee_inr: 1100
      }
    ];

    const guide = guides[index] || guides[0];
    activeGuideIndex = index;

    const tabs = Array.from(document.querySelectorAll('.letters__tab'));
    const postcard = document.getElementById('guide-postcard');
    const imgEl = document.getElementById('guide-image');
    const stampEl = document.getElementById('guide-stamp');
    const kickerEl = document.getElementById('guide-kicker');
    const titleEl = document.getElementById('guide-title');
    const summaryEl = document.getElementById('guide-summary');
    const listEl = document.getElementById('guide-highlights');
    const feeEl = document.getElementById('guide-fee');
    const applyBtn = document.getElementById('guide-apply-btn');

    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      const fill = tab.querySelector('.letters__bar-fill');
      if (fill) fill.style.width = active ? '100%' : '0%';
    });

    if (postcard) postcard.setAttribute('aria-labelledby', `guide-tab-${index}`);
    if (imgEl) {
      imgEl.src = guide.image;
      imgEl.alt = guide.alt;
    }
    if (stampEl) stampEl.textContent = guide.stamp;
    if (kickerEl) kickerEl.textContent = `Track ${guide.tab_num} · ${guide.daily_fee_inr === 0 ? 'Self-Guided' : 'Optional Local Guide'}`;
    if (titleEl) titleEl.textContent = guide.title;
    if (summaryEl) summaryEl.textContent = guide.summary;
    if (listEl) listEl.innerHTML = guide.highlights.map((h) => `<li>${h}</li>`).join('');
    if (feeEl) {
      feeEl.textContent = guide.daily_fee_inr === 0
        ? 'Included · ₹0 Guide Fee'
        : `Optional Guide · ₹${guide.daily_fee_inr.toLocaleString('en-IN')}/day`;
    }
    if (applyBtn) {
      applyBtn.dataset.guideMode = guide.daily_fee_inr === 0 ? 'self-guided' : 'local-guide';
    }

    if (animateText && motionActive && window.SplitText && titleEl) {
      try {
        const split = new window.SplitText(titleEl, { type: 'words', mask: 'words' });
        gsap.from(split.words, {
          yPercent: 105,
          duration: 0.65,
          stagger: 0.035,
          ease: 'expo.out',
          onComplete: () => split.revert()
        });
      } catch {
        // Fallback silently if SplitText revert fails
      }
    }
  }

  function initJournalStatic() {
    const tabs = Array.from(document.querySelectorAll('.letters__tab'));
    const applyBtn = document.getElementById('guide-apply-btn');
    if (!tabs.length) return;

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => {
        renderGuide(idx, motionActive);
        if (motionActive) restartGuideAutoplay();
      });

      tab.addEventListener('keydown', (e) => {
        let next = -1;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (idx + 1) % tabs.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;

        if (next >= 0) {
          e.preventDefault();
          renderGuide(next, motionActive);
          tabs[next].focus();
          if (motionActive) restartGuideAutoplay();
        }
      });
    });

    if (applyBtn) {
      applyBtn.addEventListener('click', () => {
        const mode = applyBtn.dataset.guideMode || 'self-guided';
        const radio = document.querySelector(`input[name="guide_mode"][value="${mode}"]`);
        if (radio) {
          radio.checked = true;
          radio.dispatchEvent(new Event('change', { bubbles: true }));
        }
      });
    }

    renderGuide(0, false);
  }

  function restartGuideAutoplay() {
    if (!motionActive) return;
    if (guideTimerId) clearTimeout(guideTimerId);
    if (guideBarTween) guideBarTween.kill();

    const tabs = Array.from(document.querySelectorAll('.letters__tab'));
    tabs.forEach((tab, i) => {
      const fill = tab.querySelector('.letters__bar-fill');
      if (fill) gsap.set(fill, { width: i === activeGuideIndex ? '0%' : '0%' });
    });

    if (!journalInView || journalPaused) return;

    const activeFill = tabs[activeGuideIndex]?.querySelector('.letters__bar-fill');
    if (activeFill) {
      guideBarTween = gsap.to(activeFill, {
        width: '100%',
        duration: 7,
        ease: 'none'
      });
    }

    guideTimerId = setTimeout(() => {
      const next = (activeGuideIndex + 1) % tabs.length;
      renderGuide(next, true);
      restartGuideAutoplay();
    }, 7000);
  }

  /* ========================================================================
     SECTION 11 · PERSONALIZED ITINERARY BUILDER
     ======================================================================== */
  function getSeasonForMonthNumber(monthNum) {
    const seasons = appData.seasons || FALLBACK_DATA.seasons;
    return seasons.find((s) => (s.months || []).includes(monthNum)) || seasons[0];
  }

  function populateMonthDropdown() {
    const select = document.getElementById('plan-month');
    if (!select) return;

    const now = new Date();
    const formatter = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' });
    const options = [];

    for (let i = 0; i < 12; i += 1) {
      const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
      const monthNum = d.getMonth() + 1;
      const season = getSeasonForMonthNumber(monthNum);
      const val = `${d.getFullYear()}-${String(monthNum).padStart(2, '0')}`;
      options.push(`<option value="${val}" data-month-num="${monthNum}">${formatter.format(d)} · ${season.short_label}</option>`);
    }

    select.innerHTML = options.join('');
  }

  function buildDayByDayItinerary(state) {
    const styleCfg = (appData.planner_config?.styles || FALLBACK_DATA.planner_config.styles)
      .find((s) => s.id === state.style) || FALLBACK_DATA.planner_config.styles[0];

    const placeMap = new Map((appData.places || []).map((p) => [p.place_id, p]));
    const selectedPlaces = (styleCfg.place_ids || [])
      .map((id) => placeMap.get(id))
      .filter(Boolean);

    const fallbackNames = {
      'mall-road': { name: 'Mall Road', best_time: 'Evening', tip: 'Walk after 17:00 when traffic pauses.' },
      landour: { name: 'Landour', best_time: 'Morning–Afternoon', tip: 'Stroll Char Dukan & Sister Bazaar.' },
      'gun-hill': { name: 'Gun Hill', best_time: 'Late Afternoon', tip: 'Take the ropeway up.' },
      'camels-back': { name: "Camel's Back Road", best_time: 'Sunset', tip: 'Quiet 3–4 km ridge walk.' },
      'george-everest': { name: "George Everest's House & Peak", best_time: 'Morning', tip: 'Hike the historic Park Estate crest.' },
      'kempty-falls': { name: 'Kempty Falls', best_time: 'Early Morning', tip: 'Arrive before 09:00 to beat crowds.' },
      'dalai-hills': { name: 'Dalai Hills & Happy Valley', best_time: 'Morning', tip: 'Start near Shedup Choephelling Monastery.' },
      'cloud-end': { name: "Cloud End (Cloud's End)", best_time: 'Morning', tip: 'Search "Cloud End Viewpoint Original".' },
      jharipani: { name: 'Jharipani Falls', best_time: 'Morning', tip: 'Uncrowded cascade 9 km south.' },
      'heritage-churches': { name: 'Heritage Churches', best_time: 'Afternoon', tip: "Visit St. Paul's & Christ Church." },
      dhanaulti: { name: 'Dhanaulti', best_time: 'Full Day', tip: '2.5-hr scenic pine ridge ride.' }
    };

    const resolved = (styleCfg.place_ids || []).map((id) => placeMap.get(id) || { place_id: id, ...fallbackNames[id] });
    const foodSpots = [
      'Lovely Omelette Centre & Authentic Garhwali Thali on Mall Road',
      'Landour Bakehouse (Sister Bazaar) & Cafe Ivy (Char Dukan)',
      "Kalsang Friends Corner / Doma's Café & The Chic Chocolate",
      "Emily's at Rokeby / Little Llama & roadside pahadi chai"
    ];

    const days = [];
    const perDay = Math.max(2, Math.ceil(resolved.length / state.duration));

    for (let d = 0; d < state.duration; d += 1) {
      const slice = resolved.slice(d * perDay, (d + 1) * perDay);
      const stops = slice.length ? slice : [resolved[d % resolved.length]];
      const stopText = stops.map((p) => `${p.name} (${p.best_time})`).join(' → ');
      const food = foodSpots[d % foodSpots.length];
      const mobility = d === state.duration - 1 && stops.some((s) => s.place_id === 'dhanaulti')
        ? 'Rented two-wheeler or union cab via Suwakholi'
        : 'Rented scooter + walkable ridge footpaths';

      days.push({
        day: d + 1,
        title: `Day ${d + 1} · ${stops[0]?.name || 'Mussoorie Loop'}`,
        stops: stops.map((s) => s.place_id),
        route: stopText,
        dining: food,
        mobility
      });
    }

    return { styleCfg, days, selectedPlaces };
  }

  function initItineraryBuilder() {
    const form = document.getElementById('planner-form');
    if (!form) return;

    populateMonthDropdown();

    const styleSelect = document.getElementById('plan-style');
    const monthSelect = document.getElementById('plan-month');
    const minusBtn = document.getElementById('traveller-minus');
    const plusBtn = document.getElementById('traveller-plus');
    const countOutput = document.getElementById('traveller-count');
    const emailInput = document.getElementById('plan-email');
    const emailError = document.getElementById('plan-email-error');

    const bvImage = document.getElementById('bv-image');
    const bvWipe = document.getElementById('bv-wipe');
    const bvSeasonPill = document.getElementById('bv-season-pill');
    const bvModePill = document.getElementById('bv-mode-pill');
    const bvTitle = document.getElementById('bv-title');
    const bvStayNote = document.getElementById('bv-stay-note');
    const bvEstimate = document.getElementById('bv-estimate');
    const bvPriceSub = document.getElementById('bv-price-sub');
    const bvIcons = document.getElementById('bv-traveller-icons');
    const bvDaysPreview = document.getElementById('bv-days-preview');

    const resultPanel = document.getElementById('planner-result');
    const resultTitle = document.getElementById('result-title');
    const resultDays = document.getElementById('result-days');
    const resultJson = document.getElementById('result-json');
    const copyBtn = document.getElementById('copy-payload-btn');

    let travellers = 2;
    let prevStyle = styleSelect?.value || 'classic';

    const getState = () => {
      const style = styleSelect?.value || 'classic';
      const duration = Number(form.querySelector('input[name="duration"]:checked')?.value || 3);
      const budget = form.querySelector('input[name="budget"]:checked')?.value || 'budget';
      const guideMode = form.querySelector('input[name="guide_mode"]:checked')?.value || 'self-guided';
      const selectedOpt = monthSelect?.options[monthSelect.selectedIndex];
      const monthNum = Number(selectedOpt?.dataset.monthNum || new Date().getMonth() + 1);
      const monthValue = monthSelect?.value || '';
      const season = getSeasonForMonthNumber(monthNum);
      return { style, duration, budget, guideMode, monthNum, monthValue, season, travellers };
    };

    const renderTravellerIcons = (count) => {
      if (!bvIcons) return;
      bvIcons.setAttribute('aria-label', `${count} travellers`);
      const iconSvg =
        '<svg class="bv__person" viewBox="0 0 12 16" fill="currentColor" aria-hidden="true"><circle cx="6" cy="3.5" r="2.5"/><path d="M1.5 15c0-2.8 2-4.8 4.5-4.8s4.5 2 4.5 4.8H1.5Z"/></svg>';
      bvIcons.innerHTML = iconSvg.repeat(count);
    };

    const updatePreview = (styleChanged = false) => {
      const state = getState();
      const budgetCfg = (appData.planner_config?.budgets || FALLBACK_DATA.planner_config.budgets)
        .find((b) => b.id === state.budget) || FALLBACK_DATA.planner_config.budgets[1];
      const { styleCfg, days } = buildDayByDayItinerary(state);

      const guideDaily = state.guideMode === 'local-guide' ? 1200 : 0;
      const estimate = (state.duration * state.travellers * budgetCfg.per_person_per_day_inr) + (guideDaily * state.duration);

      if (bvSeasonPill) bvSeasonPill.textContent = state.season.label;
      if (bvModePill) bvModePill.textContent = state.guideMode === 'local-guide' ? 'With Local Guide' : 'Self-Guided';
      if (bvStayNote) bvStayNote.textContent = budgetCfg.stay_note;
      if (bvPriceSub) {
        bvPriceSub.textContent = `${state.duration} ${state.duration === 1 ? 'day' : 'days'} · ${state.travellers} ${state.travellers === 1 ? 'traveller' : 'travellers'} · ${budgetCfg.label.split(' (')[0]}`;
      }

      renderTravellerIcons(state.travellers);

      if (bvDaysPreview) {
        bvDaysPreview.innerHTML = days
          .map((d) => `<li><strong>${d.title}:</strong> ${d.route}</li>`)
          .join('');
      }

      if (styleChanged && bvImage) {
        if (motionActive && bvWipe) {
          gsap.timeline()
            .to(bvWipe, { scaleX: 1, duration: 0.28, ease: 'power2.in' })
            .add(() => {
              bvImage.src = styleCfg.image;
              bvImage.alt = styleCfg.alt;
            })
            .to(bvWipe, { scaleX: 0, transformOrigin: 'right', duration: 0.38, ease: 'expo.out' })
            .set(bvWipe, { transformOrigin: 'left' });
        } else {
          bvImage.src = styleCfg.image;
          bvImage.alt = styleCfg.alt;
        }
      }

      if (bvTitle) {
        bvTitle.textContent = styleCfg.short_title;
        if (styleChanged && motionActive && window.SplitText) {
          try {
            const split = new window.SplitText(bvTitle, { type: 'words', mask: 'words' });
            gsap.from(split.words, {
              yPercent: 105,
              duration: 0.55,
              stagger: 0.04,
              ease: 'expo.out',
              onComplete: () => split.revert()
            });
          } catch {
            // Fallback silently
          }
        }
      }

      if (bvEstimate) {
        if (motionActive && window.gsap) {
          const counter = { val: lastEstimateValue };
          gsap.to(counter, {
            val: estimate,
            duration: 0.45,
            ease: 'power2.out',
            onUpdate: () => {
              bvEstimate.textContent = Math.round(counter.val).toLocaleString('en-IN');
            }
          });
        } else {
          bvEstimate.textContent = estimate.toLocaleString('en-IN');
        }
        lastEstimateValue = estimate;
      }
    };

    const setTravellers = (next) => {
      travellers = Math.max(1, Math.min(8, next));
      if (countOutput) countOutput.textContent = String(travellers);
      if (minusBtn) minusBtn.disabled = travellers <= 1;
      if (plusBtn) plusBtn.disabled = travellers >= 8;
      updatePreview(false);
    };

    if (minusBtn) minusBtn.addEventListener('click', () => setTravellers(travellers - 1));
    if (plusBtn) plusBtn.addEventListener('click', () => setTravellers(travellers + 1));

    form.addEventListener('change', (e) => {
      const styleChanged = e.target === styleSelect && styleSelect.value !== prevStyle;
      if (styleChanged) prevStyle = styleSelect.value;
      updatePreview(styleChanged);
    });

    if (emailInput && emailError) {
      emailInput.addEventListener('input', () => {
        if (emailInput.validity.valid) emailError.textContent = '';
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = (emailInput?.value || '').trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!emailOk) {
        if (emailError) emailError.textContent = 'Please enter a valid email address to generate your itinerary.';
        if (emailInput) emailInput.focus();
        return;
      }
      if (emailError) emailError.textContent = '';

      const state = getState();
      const budgetCfg = (appData.planner_config?.budgets || FALLBACK_DATA.planner_config.budgets)
        .find((b) => b.id === state.budget) || FALLBACK_DATA.planner_config.budgets[1];
      const { styleCfg, days } = buildDayByDayItinerary(state);
      const guideDaily = state.guideMode === 'local-guide' ? 1200 : 0;
      const estimatedInr = (state.duration * state.travellers * budgetCfg.per_person_per_day_inr) + (guideDaily * state.duration);

      const payload = {
        endpoint: 'POST /api/itineraries/mussoorie',
        destination_id: 'mussoorie',
        created_at: new Date().toISOString(),
        request: {
          style: state.style,
          style_label: styleCfg.label,
          duration_days: state.duration,
          budget_tier: state.budget,
          travel_month: state.monthValue,
          season_id: state.season.id,
          travellers: state.travellers,
          exploration_mode: state.guideMode,
          email
        },
        estimate: {
          currency: 'INR',
          total_inr: estimatedInr,
          stay_recommendation: budgetCfg.stay_note
        },
        season_advisory: {
          weather: state.season.weather,
          crowd_level: state.season.crowd_level,
          local_tip: state.season.local_tip
        },
        itinerary_days: days
      };

      window.__MUSSOORIE_LAST_PAYLOAD__ = payload;
      console.info('Mussoorie Itinerary Payload (backend-ready):', payload);

      if (resultTitle) {
        resultTitle.textContent = `${state.duration}-Day ${styleCfg.short_title} (${state.season.short_label})`;
      }
      if (resultDays) {
        resultDays.innerHTML = days
          .map(
            (d) => `
            <div class="day-card">
              <h4 class="day-card__title">${d.title}</h4>
              <p class="day-card__meta"><strong>Route:</strong> ${d.route}</p>
              <p class="day-card__meta"><strong>Food Pick:</strong> ${d.dining}</p>
              <p class="day-card__meta"><strong>Mobility:</strong> ${d.mobility}</p>
            </div>`
          )
          .join('');
      }
      if (resultJson) {
        resultJson.textContent = JSON.stringify(payload, null, 2);
      }
      if (resultPanel) {
        resultPanel.hidden = false;
      }
    });

    if (copyBtn && resultJson) {
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(resultJson.textContent || '');
          copyBtn.textContent = 'Copied!';
          setTimeout(() => {
            copyBtn.textContent = 'Copy JSON Payload';
          }, 2000);
        } catch {
          copyBtn.textContent = 'Select JSON below';
        }
      });
    }

    setTravellers(2);
  }

  /* ========================================================================
     SECTION 12 · NEWSLETTER FORM
     ======================================================================== */
  function initNewsletter() {
    const form = document.getElementById('newsletter-form');
    const input = document.getElementById('newsletter-email');
    const msg = document.getElementById('newsletter-msg');
    if (!form || !input || !msg) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        msg.textContent = 'Enter a valid email address to subscribe.';
        input.focus();
        return;
      }
      msg.textContent = `Subscribed ${email} to Mussoorie seasonal alerts.`;
      form.reset();
    });
  }

  /* ========================================================================
     GSAP MOTION SECTIONS (CHUNKED VIA setTimeout(tick, 0))
     ======================================================================== */
  let heroKenBurnsTween = null;

  function setupHero() {
    const heroStage = document.querySelector('.hero__stage');
    const heroMedia = document.getElementById('hero-media');
    const heroImg = heroMedia?.querySelector('img');
    const heroContent = document.querySelector('.hero__content');
    if (!heroStage || !heroMedia || !heroImg) return;

    heroKenBurnsTween = gsap.to(heroImg, {
      scale: isMobileViewport() ? 1.05 : 1.12,
      duration: 18,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true
    });

    window.ScrollTrigger.create({
      trigger: heroStage,
      start: 'top bottom',
      end: 'bottom top',
      onEnter: () => heroKenBurnsTween?.play(),
      onEnterBack: () => heroKenBurnsTween?.play(),
      onLeave: () => heroKenBurnsTween?.pause(),
      onLeaveBack: () => heroKenBurnsTween?.pause()
    });

    if (isMobileViewport()) return;

    gsap.timeline({
      scrollTrigger: {
        trigger: heroStage,
        start: 'top top',
        end: '+=85%',
        pin: true,
        scrub: true
      }
    })
      .to(heroMedia, {
        clipPath: 'inset(6% 4% 6% 4% round 22px)',
        ease: 'none'
      }, 0)
      .to(heroContent, {
        opacity: 0.08,
        y: -36,
        ease: 'none'
      }, 0);
  }

  function runHeroEntrance() {
    const lines = document.querySelectorAll('.hero__line');
    if (!lines.length || !window.SplitText) return;
    try {
      const split = new window.SplitText(lines, { type: 'lines', mask: 'lines' });
      gsap.from(split.lines, {
        yPercent: 118,
        duration: 1.1,
        stagger: 0.1,
        ease: 'expo.out',
        onComplete: () => split.revert()
      });
    } catch {
      // Keep text visible
    }
  }

  function setupManifesto() {
    const mainPic = document.querySelector('.mf__pic--main');
    const smallPic = document.querySelector('.mf__pic--small');
    const pill = document.querySelector('.mf__pill');
    const section = document.getElementById('manifesto');
    if (!section || !mainPic) return;

    gsap.fromTo(
      mainPic,
      { clipPath: 'inset(100% 0% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: mainPic, start: 'top 82%', once: true }
      }
    );

    gsap.to(mainPic, {
      yPercent: -6,
      ease: 'none',
      scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true }
    });

    if (smallPic) {
      gsap.fromTo(
        smallPic,
        { yPercent: 12 },
        {
          yPercent: -12,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true }
        }
      );
    }

    if (pill) {
      gsap.to(pill, {
        y: -14,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    }
  }

  function setupJourneys() {
    const viewport = document.getElementById('places-viewport');
    const track = document.getElementById('places-track');
    const wavePath = document.getElementById('journeys-wave-path');
    if (!viewport || !track) return;

    rebuildPlacesScrollTrigger();

    // Native horizontal swipe counter sync on mobile viewports
    viewport.addEventListener('scroll', () => {
      if (!isMobileViewport()) return;
      const maxScrollLeft = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
      const visibleCount = track.querySelectorAll('.place-card:not(.is-hidden)').length;
      const progress = Math.min(1, Math.max(0, viewport.scrollLeft / maxScrollLeft));
      updatePlacesCounter(progress, visibleCount);
    }, { passive: true });

    // Velocity-driven vertical wave + subtle tilt on visible cards (desktop only)
    const getVelocity = () => (lenis ? lenis.velocity : 0);
    gsap.ticker.add(() => {
      if (!motionActive || isMobileViewport()) return;
      const v = Math.max(-24, Math.min(24, getVelocity()));
      const cards = track.querySelectorAll('.place-card:not(.is-hidden)');
      cards.forEach((card, idx) => {
        const phase = idx % 2 === 0 ? 1 : -1;
        gsap.set(card, {
          y: v * 0.45 * phase,
          rotation: v * 0.08 * phase
        });
      });
      if (wavePath) {
        const shift = Math.sin(Date.now() * 0.0012) * 8 + v * 0.6;
        wavePath.setAttribute('transform', `translate(0, ${shift.toFixed(1)})`);
      }
    });

    // Pointer drag-to-scroll via Observer + Lenis (fine pointer desktop only)
    if (window.Observer && isFinePointer()) {
      window.Observer.create({
        target: viewport,
        type: 'pointer',
        dragMinimum: 4,
        onDrag: (self) => {
          if (isMobileViewport()) return;
          if (lenis) {
            lenis.scrollTo(window.scrollY - self.deltaX * 1.45, { immediate: true });
          } else {
            window.scrollBy(0, -self.deltaX * 1.45);
          }
        }
      });
    }
  }

  function setupZoom() {
    if (isMobileViewport()) return;
    const section = document.getElementById('arrive');
    const stage = section?.querySelector('.zoom__stage');
    const win = section?.querySelector('.zoom__window');
    const img = win?.querySelector('img');
    const leftSide = section?.querySelector('.zoom__side--left');
    const rightSide = section?.querySelector('.zoom__side--right');
    const reveal = section?.querySelector('.zoom__reveal');
    if (!section || !stage || !win || !img) return;

    gsap.set(img, { scale: 1.6 });
    if (reveal) gsap.set(reveal, { opacity: 0, y: 28 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: stage,
        start: 'top top',
        end: '+=170%',
        pin: true,
        scrub: true
      }
    });

    if (leftSide) tl.to(leftSide, { xPercent: -40, opacity: 0, ease: 'none' }, 0);
    if (rightSide) tl.to(rightSide, { xPercent: 40, opacity: 0, ease: 'none' }, 0);
    tl.to(win, { width: '100vw', height: '100vh', borderRadius: 0, ease: 'none' }, 0);
    tl.to(img, { scale: 1, ease: 'none' }, 0);
    if (reveal) tl.to(reveal, { opacity: 1, y: 0, ease: 'power2.out' }, 0.55);
  }

  function setupRetreats() {
    if (isTabletOrMobile()) return;
    const cards = Array.from(document.querySelectorAll('.retreat'));
    cards.forEach((card, idx) => {
      const next = cards[idx + 1];
      if (!next) return;
      const inner = card.querySelector('.retreat__inner');
      const shade = card.querySelector('.retreat__shade');
      if (!inner || !shade) return;

      gsap.to(inner, {
        scale: 0.88,
        ease: 'none',
        scrollTrigger: {
          trigger: next,
          start: 'top 85%',
          end: 'top 15%',
          scrub: true
        }
      });

      gsap.to(shade, {
        opacity: 0.6,
        ease: 'none',
        scrollTrigger: {
          trigger: next,
          start: 'top 85%',
          end: 'top 15%',
          scrub: true
        }
      });
    });
  }

  function setupExperiences() {
    const cards = Array.from(document.querySelectorAll('.exp-card'));
    const clips = [
      'inset(100% 0% 0% 0%)',
      'inset(0% 100% 0% 0%)',
      'inset(0% 0% 0% 100%)',
      'inset(0% 0% 100% 0%)'
    ];

    cards.forEach((card, idx) => {
      const media = card.querySelector('.exp-card__media');
      const img = media?.querySelector('img');
      if (!media || !img) return;

      gsap.fromTo(
        media,
        { clipPath: clips[idx % clips.length] },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.05,
          ease: 'expo.out',
          scrollTrigger: { trigger: card, start: 'top 85%', once: true }
        }
      );

      gsap.fromTo(
        img,
        { scale: isMobileViewport() ? 1.12 : 1.4 },
        {
          scale: 1,
          duration: 1.15,
          ease: 'expo.out',
          scrollTrigger: { trigger: card, start: 'top 88%', once: true }
        }
      );
    });
  }

  function setupMarquee() {
    const rows = document.querySelectorAll('.places__row');
    if (!rows.length) return;
    gsap.from(rows, {
      opacity: 0.15,
      y: 26,
      duration: 0.9,
      stagger: 0.15,
      ease: 'expo.out',
      scrollTrigger: { trigger: '#zones', start: 'top 82%', once: true }
    });
  }

  function initJournal() {
    const section = document.getElementById('guides');
    const letters = document.getElementById('letters');
    const tiltEl = document.getElementById('postcard-tilt');
    const stampEl = document.getElementById('guide-stamp');
    if (!section || !letters) return;

    if (tiltEl && isFinePointer()) {
      const rx = gsap.quickTo(tiltEl, 'rotationX', { duration: 0.45, ease: 'power3.out' });
      const ry = gsap.quickTo(tiltEl, 'rotationY', { duration: 0.45, ease: 'power3.out' });
      tiltEl.addEventListener('pointermove', (e) => {
        const rect = tiltEl.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        rx(-py * 7);
        ry(px * 9);
      });
      tiltEl.addEventListener('pointerleave', () => {
        rx(0);
        ry(0);
      });
    }

    if (stampEl) {
      gsap.to(stampEl, { rotation: 360, duration: 28, repeat: -1, ease: 'none' });
    }

    letters.addEventListener('mouseenter', () => {
      journalPaused = true;
      restartGuideAutoplay();
    });
    letters.addEventListener('mouseleave', () => {
      journalPaused = false;
      restartGuideAutoplay();
    });
    letters.addEventListener('focusin', () => {
      journalPaused = true;
      restartGuideAutoplay();
    });
    letters.addEventListener('focusout', () => {
      journalPaused = false;
      restartGuideAutoplay();
    });

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          journalInView = entries[0]?.isIntersecting || false;
          restartGuideAutoplay();
        },
        { threshold: 0.25 }
      );
      io.observe(letters);
    }
  }

  function setupBooking() {
    const sendBtn = document.getElementById('btn-send');
    if (!sendBtn || !isFinePointer()) return;
    const qx = gsap.quickTo(sendBtn, 'x', { duration: 0.35, ease: 'power3.out' });
    const qy = gsap.quickTo(sendBtn, 'y', { duration: 0.35, ease: 'power3.out' });

    sendBtn.addEventListener('pointermove', (e) => {
      const rect = sendBtn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.28;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
      qx(dx);
      qy(dy);
    });
    sendBtn.addEventListener('pointerleave', () => {
      qx(0);
      qy(0);
    });
  }

  function setupReviews() {
    const container = document.getElementById('reviews-marquee');
    const track = document.getElementById('reviews-track');
    if (!container || !track) return;

    const originals = Array.from(track.children);
    originals.forEach((node) => {
      const clone = node.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });

    const marqueeTween = gsap.to(track, {
      xPercent: -50,
      duration: 38,
      ease: 'none',
      repeat: -1
    });

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) marqueeTween.play();
          else marqueeTween.pause();
        },
        { threshold: 0.05 }
      );
      io.observe(container);
    }
  }

  function setupFooter() {
    const wordmark = document.getElementById('footer-wordmark');
    if (!wordmark || !window.SplitText) return;
    try {
      const split = new window.SplitText(wordmark, { type: 'chars', mask: 'chars' });
      gsap.from(split.chars, {
        yPercent: 105,
        stagger: 0.04,
        ease: 'none',
        scrollTrigger: {
          trigger: '.footer__bottom',
          start: 'top 95%',
          end: 'bottom bottom',
          scrub: true
        }
      });
    } catch {
      // Leave wordmark visible
    }
  }

  function headingJobs() {
    const headings = Array.from(document.querySelectorAll('[data-split-heading]'));
    return headings.map((el) => () => {
      try {
        const split = new window.SplitText(el, { type: 'lines', mask: 'lines' });
        gsap.from(split.lines, {
          yPercent: 105,
          duration: 0.9,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
          onComplete: () => split.revert()
        });
      } catch {
        // Ignore split failures gracefully
      }
    });
  }

  function initImageRefresh() {
    const imgs = Array.from(document.querySelectorAll('img[loading="lazy"]'));
    let timer = null;
    const scheduleRefresh = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      }, 160);
    };
    imgs.forEach((img) => {
      if (!img.complete) img.addEventListener('load', scheduleRefresh, { once: true });
    });
  }

  function runPreloader(onComplete) {
    const preloader = document.getElementById('preloader');
    const countEl = document.getElementById('preloader-count');
    const barEl = document.getElementById('preloader-bar-fill');
    const heroCard = document.getElementById('preloader-hero-card');
    const heroMedia = document.getElementById('hero-media');
    const cards = Array.from(document.querySelectorAll('.preloader__card'));

    if (!preloader || !cards.length || !heroCard || !heroMedia) {
      if (preloader) preloader.classList.add('is-done');
      onComplete?.();
      return;
    }

    let finished = false;
    const finishPreloader = () => {
      if (finished) return;
      finished = true;
      preloader.classList.add('is-done');
      preloader.style.display = 'none';
      onComplete?.();
    };

    // JS 14s hard failsafe
    const safetyTimer = setTimeout(finishPreloader, 14000);

    cards.forEach((card) => {
      const img = card.querySelector('img');
      gsap.set(card, { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.06 });
      if (img) gsap.set(img, { scale: 1.35 });
    });

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        try {
          window.Flip.fit(heroCard, heroMedia, {
            duration: 1.35,
            ease: 'expo.inOut',
            scale: true,
            onComplete: () => {
              clearTimeout(safetyTimer);
              gsap.to(preloader, {
                opacity: 0,
                duration: 0.35,
                onComplete: finishPreloader
              });
            }
          });
        } catch {
          clearTimeout(safetyTimer);
          finishPreloader();
        }
      }
    });

    tl.to(counter, {
      val: 100,
      duration: 1.5,
      ease: 'power2.inOut',
      onUpdate: () => {
        const pct = Math.round(counter.val);
        if (countEl) countEl.textContent = `${pct}%`;
        if (barEl) barEl.style.width = `${pct}%`;
      }
    }, 0);

    cards.forEach((card, idx) => {
      const img = card.querySelector('img');
      const at = idx * 0.2;
      tl.to(card, {
        clipPath: 'inset(0% 0% 0% 0%)',
        scale: 1,
        duration: 0.65,
        ease: 'expo.out'
      }, at);
      if (img) {
        tl.to(img, {
          scale: 1,
          duration: 0.85,
          ease: 'expo.out'
        }, at);
      }
    });
  }

  /* ========================================================================
     STATIC MODE & CHUNKED MOTION BOOTSTRAP
     ======================================================================== */
  function initStatic() {
    document.documentElement.classList.add('is-static');
    const preloader = document.getElementById('preloader');
    if (preloader) {
      preloader.classList.add('is-done');
      preloader.style.display = 'none';
    }
    initLightbox();
    initPlacesFilters();
  }

  function motionFailed(err) {
    console.warn('Motion system fell back to static mode:', err);
    motionActive = false;
    try {
      if (window.ScrollTrigger) {
        window.ScrollTrigger.getAll().forEach((st) => st.kill());
      }
      if (window.gsap) {
        gsap.set(
          '.zoom__reveal, .zoom__side--left, .zoom__side--right, .zoom__window, .zoom__window img, .mf__pic--main, .mf__pic--small, .exp-card__media, .exp-card__media img, .places__row, .hero__content, .hero__media',
          { clearProps: 'all' }
        );
      }
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
    } catch {
      // Ignore cleanup error
    }
    initStatic();
  }

  async function initMotion() {
    try {
      gsap.registerPlugin(window.ScrollTrigger, window.SplitText, window.Flip, window.Observer);
      window.ScrollTrigger.config({ ignoreMobileResize: true });

      if (window.Lenis) {
        lenis = new window.Lenis({
          lerp: 0.085,
          smoothWheel: true,
          wheelMultiplier: 1
        });
        lenis.on('scroll', window.ScrollTrigger.update);
        gsap.ticker.add((time) => {
          if (lenis) lenis.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
      }

      motionActive = true;

      const preloaderDonePromise = new Promise((resolve) => {
        runPreloader(resolve);
      });

      const tasks = [
        setupHero,
        setupManifesto,
        setupJourneys,
        setupZoom,
        setupRetreats,
        setupExperiences,
        setupMarquee,
        initJournal,
        setupBooking,
        setupReviews,
        setupFooter
      ];

      for (const task of tasks) {
        await new Promise((resolve) => {
          setTimeout(() => {
            task();
            resolve();
          }, 0);
        });
      }

      await Promise.race([document.fonts.ready, wait(2500)]);

      const hJobs = headingJobs();
      for (const job of hJobs) {
        await new Promise((resolve) => {
          setTimeout(() => {
            job();
            resolve();
          }, 40);
        });
      }

      initPlacesFilters();
      initLightbox();
      initImageRefresh();
      window.ScrollTrigger.refresh();

      await preloaderDonePromise;
      runHeroEntrance();
    } catch (err) {
      motionFailed(err);
    }
  }

  /* ========================================================================
     BOOTSTRAP
     ======================================================================== */
  async function boot() {
    await loadDestinationData();
    startClockAndTicker();
    initMobileMenu();
    initAnchorNavigation();
    initSeasonalTabs();
    initJournalStatic();
    initItineraryBuilder();
    initNewsletter();

    if (prefersReducedMotion() || !hasMotionLibs()) {
      initStatic();
    } else {
      initMotion();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
