/* ==========================================================================
   CUQTER MESSENGER — Interactive Experience Engine
   8-Screen Crawler · Mobile/Desktop Switcher · Slide-Over Drawer · Scroll FX
   ========================================================================== */

const CUQTER_SCREENS = [
  {
    id: 'splash',
    index: '01',
    short: 'Splash',
    title: 'Brand Entry · from Beatz',
    img: 'File/screens/01_splash.jpg',
    sub: 'Minimalist OLED launch screen',
    desc: 'Every launch begins on pure obsidian black with the crisp geometric Cuqter emblem and subtle Beatz attribution — zero visual noise, instant wake-up readiness, and battery-saving OLED contrast.',
    bullets: [
      { title: 'True OLED Black', sub: 'Turns off black pixels to save power' },
      { title: 'Instant Brand Anchor', sub: 'High-contrast vector-sharp emblem' },
      { title: 'Beatz Ecosystem', sub: 'Consistent identity across releases' },
      { title: 'Fast Cold Start', sub: 'Lightweight WebAPK splash shell' }
    ]
  },
  {
    id: 'chats',
    index: '02',
    short: 'Chats',
    title: 'Cuqter Chats Home',
    img: 'File/screens/02_chats.jpg',
    sub: 'Clean inbox & floating pill nav',
    desc: 'The primary inbox removes clutter and keeps focus on your conversations. Features an instant search pill, clean call/message activity previews, stacked quick-action buttons (camera + contacts), and Cuqter’s signature floating pill bottom navigation.',
    bullets: [
      { title: 'Quick User Search', sub: 'Find friends and handles instantly' },
      { title: 'Call & Read Signals', sub: 'Voice call tags and delivery ticks' },
      { title: 'Stacked Action FABs', sub: 'One-thumb camera and contact access' },
      { title: 'Floating Pill Nav', sub: 'Frosted glass 4-tab switcher' }
    ]
  },
  {
    id: 'status',
    index: '03',
    short: 'Status',
    title: 'Moments & Status Updates',
    img: 'File/screens/03_status.jpg',
    sub: 'Share photos, video, or notes',
    desc: 'A calm, ad-free space for ephemeral updates. Share photos, short videos, or quick notes with friends without algorithmic feeds or sponsored distractions.',
    bullets: [
      { title: 'One-Tap Composer', sub: 'Direct camera shortcut on My Status' },
      { title: 'Quiet Empty State', sub: 'Clear prompts with zero noise' },
      { title: 'Audience Control', sub: 'Configurable inside Profile Manage' },
      { title: 'Cohesive Pill Nav', sub: 'Active ring indicator in tab bar' }
    ]
  },
  {
    id: 'profile',
    index: '04',
    short: 'Profile',
    title: 'Personal Profile Hub',
    img: 'File/screens/04_profile.jpg',
    sub: 'Private badge, handle & QR',
    desc: 'Your identity card inside Cuqter. Includes one-tap handle copy, clear Private lock status badge, expressive bio support, prominent white Edit Profile CTA, QR code scanner shortcut, and direct links to Friends and Profile Privacy.',
    bullets: [
      { title: 'Private Lock Badge', sub: 'Instant visibility posture indicator' },
      { title: 'Copyable Handle', sub: '@username sharing in one tap' },
      { title: 'QR & Settings Bar', sub: 'Fast top-right utility shortcuts' },
      { title: 'Connections Counter', sub: 'Clear friend graph overview' }
    ]
  },
  {
    id: 'privacy',
    index: '05',
    short: 'Privacy',
    title: 'Profile Manage & Visibility',
    img: 'File/screens/05_privacy.jpg',
    sub: 'Granular visibility toggles',
    desc: 'Total control over who can see your presence. Flip Private Profile on to hide from global search, and tune visibility separately for Profile Photo, Last Seen & Online, About/Bio, Status Updates, and Blocked Contacts.',
    bullets: [
      { title: 'Private Profile Mode', sub: 'Hidden from search & strangers' },
      { title: '4 Visibility Scopes', sub: 'Photo, Online, Bio, and Status' },
      { title: 'Blocked Contacts List', sub: 'Centralized moderation controls' },
      { title: 'High-Contrast Switches', sub: 'Instant tactile on/off feedback' }
    ]
  },
  {
    id: 'security',
    index: '06',
    short: 'Security',
    title: 'Security Center (2/4 Score)',
    img: 'File/screens/06_security.jpg',
    sub: 'App Lock, 2FA & Active Devices',
    desc: 'An actionable security posture dashboard built directly into the app. Shows your live protection score (e.g. High Security 2/4), guiding you to enable Two-Step PIN Verification, Biometric App Lock, Active Device management, and Login Alerts.',
    bullets: [
      { title: 'Protection Score Card', sub: 'Clear 2/4 checklist nudges' },
      { title: 'Biometric App Lock', sub: 'Passcode/fingerprint gate on open' },
      { title: 'Active Devices Audit', sub: 'Remote logout for old sessions' },
      { title: 'Presence & Receipts', sub: 'Control Last Seen & read ticks' }
    ]
  },
  {
    id: 'about',
    index: '07',
    short: 'About',
    title: 'About Cuqter v1.5.119 (9)',
    img: 'File/screens/07_about.jpg',
    sub: 'Core pillars & update checker',
    desc: 'Transparent product identity featuring the glowing metallic Cuqter seal, exact build version (1.5.119 (9)), built-in update checker, and the three official pillars: Cozy Interface, Secure Delivery, and AI Image Generator.',
    bullets: [
      { title: 'Cozy Interface', sub: 'Custom themes & chat wallpapers' },
      { title: 'Secure Delivery', sub: 'Real-time seen/unseen tick states' },
      { title: 'AI Image Generator', sub: 'Create artwork inside conversations' },
      { title: 'Direct Support Links', sub: 'FAQ, Feedback, Terms, Privacy' }
    ]
  },
  {
    id: 'chat_room',
    index: '08',
    short: 'Chat',
    title: 'Live Conversation Room',
    img: 'File/screens/08_chat_room.jpg',
    sub: 'Textured dark canvas & media bar',
    desc: 'Designed for effortless late-night texting. Subtle dark canvas texture reduces eye strain, paired with a compact header showing active status, voice/video call triggers, rounded message bubbles, and an expandable input bar with emoji, camera, and voice notes.',
    bullets: [
      { title: 'Active Presence Bar', sub: 'Voice, video & quick menu icons' },
      { title: 'Textured Dark Canvas', sub: 'Depth without glare or clutter' },
      { title: 'Rich Input Dock', sub: 'Attachments, emoji, camera, mic' },
      { title: 'Clean Day Separators', sub: 'Subtle Yesterday/Today pill tags' }
    ]
  }
];

const RESEARCH_BRIEFS = [
  {
    id: 'oled-ergonomics',
    category: 'Design Systems · 4 min read',
    metric: 'OLED Dark Study',
    title: 'Why Cozy OLED Interfaces Outperform Harsh White Messengers',
    img: 'File/assets/desktop_mobile.jpg',
    wide: true,
    summary: 'Analyzing eye fatigue, contrast ratios, and one-handed thumb reach across Cuqter’s floating pill navigation system on modern tall displays.',
    body: 'Most messaging apps were originally designed for daytime LCD screens and later wrapped in flat dark themes. Cuqter reverses that hierarchy: its baseline canvas sits on layered obsidian (#050507 to #15151a), preserving crisp readability for text bubbles and icons while eliminating glare during late-night sessions. Placing primary navigation inside a bottom floating pill keeps 90% of high-frequency actions within natural thumb reach.',
    highlights: [
      'Layered dark elevation (void → elevated → card → frosted pill) creates depth without loud borders.',
      'Floating bottom pill keeps Chats, Status, Calls, and Profile within comfortable one-handed arc.',
      'Subtle grain textures prevent OLED banding and elevate the tactile hardware feel.'
    ]
  },
  {
    id: 'zero-trust-security',
    category: 'Security Research · 5 min read',
    metric: '4-Layer Posture',
    title: 'Turning Complex Privacy Controls into an Actionable Security Score',
    img: 'File/assets/security_vault.jpg',
    wide: true,
    summary: 'How Cuqter’s Security Center turns 2FA, biometric App Lock, Active Devices, and Login Alerts into clear, frictionless defaults users actually enable.',
    body: 'Industry research consistently shows that buried privacy settings go unused. In Cuqter v1.5.119, security is elevated into a clear score card ("High Security 2/4") that surfaces verified email status, Two-Step PIN protection, biometric App Lock, and Active Device sessions in one scrollable column. Pairing Private Profile discovery locks with granular per-field visibility puts users in command of their digital footprint.',
    highlights: [
      'Progress-based security scoring nudges users toward full 4/4 hardening.',
      'Separate visibility scopes for Profile Photo, Last Seen, About/Bio, and Status Updates.',
      'Remote session visibility helps users audit and revoke old desktop/mobile logins.'
    ]
  },
  {
    id: 'in-chat-ai',
    category: 'Product Future · 4 min read',
    metric: 'Native AI Studio',
    title: 'The Future of Expressive Messaging: Built-In AI Image Generation',
    img: 'File/assets/ai_art_engine.jpg',
    wide: true,
    summary: 'Reducing context-switching by bringing creative image generation directly into the conversation composer instead of external apps.',
    body: 'Modern conversations increasingly blend text, voice notes, reactions, and custom visuals. Historically, creating a custom visual meant leaving the chat, opening a separate tool, saving to gallery, and uploading back. Cuqter’s AI Image Generator brings that loop inside the thread itself — turning creative prompts into instant, shareable artwork without breaking conversational flow.',
    highlights: [
      'Zero app-switching between idea, generation, and sharing inside a chat.',
      'Fits natively into Cuqter’s "+" attachment bar alongside camera and voice notes.',
      'Designed with privacy-first guardrails and clean media compression.'
    ]
  },
  {
    id: 'cross-platform-parity',
    category: 'Architecture · 3 min read',
    metric: 'Mobile + Desktop',
    title: 'Bringing Mobile Pill Ergonomics to the Desktop Web Client',
    img: 'File/assets/hero_studio.jpg',
    wide: true,
    summary: 'Mapping mobile chat speed, clean typography, and dark-mode calm onto wide desktop monitors without overwhelming sidebar density.',
    body: 'Desktop chat clients often feel cramped or visually loud compared to their mobile counterparts. By anchoring the desktop experience with a fixed 300px conversation rail, calm dark radial canvas, pill search input, and monochrome sent bubbles, Cuqter delivers instant familiarity when switching between your phone and browser.',
    highlights: [
      'Consistent typography, rounded bubbles, and status cues across mobile and web.',
      'Keyboard-first composer with instant Send and quick AI artwork shortcut.',
      'Responsive breakpoint collapse keeps narrow tablet and split-screen windows usable.'
    ]
  }
];

const DEMO_CHATS = [
  {
    id: 'mahendran',
    name: 'Mahendran S',
    initials: 'MS',
    status: 'Active 19h · Private Profile',
    time: 'Yesterday',
    preview: 'Hi',
    messages: [
      { dir: 'in', text: 'Hi', time: '10:01 AM' },
      { dir: 'out', text: 'Hey! Testing the new Cuqter v1.5.119 desktop view.', time: '10:03 AM' },
      { dir: 'in', text: 'Looks super clean on OLED dark mode. Did you turn on App Lock too?', time: '10:04 AM' }
    ]
  },
  {
    id: 'leo',
    name: 'LEO DAS',
    initials: 'LD',
    status: 'Encrypted voice ready',
    time: 'Yesterday',
    preview: 'Voice Call · 4m 12s',
    messages: [
      { dir: 'in', text: 'Voice Call · Connected smoothly', time: '08:15 PM' },
      { dir: 'out', text: 'Audio clarity is sharp even on slow data.', time: '08:20 PM' }
    ]
  },
  {
    id: 'kani',
    name: 'kani',
    initials: 'KA',
    status: 'Last seen recently',
    time: 'Yesterday',
    preview: 'Voice Call',
    messages: [
      { dir: 'in', text: 'Voice Call', time: '04:42 PM' },
      { dir: 'out', text: 'Just sent you the updated privacy setup tips!', time: '04:45 PM' }
    ]
  }
];

let currentMobileIdx = 1; // Default to Chats screen
let activeDrawerMode = 'screen'; // 'screen' | 'research'
let activeDrawerIdx = 0;
let activeChatId = 'mahendran';

/* ---------- Initialize Everything ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initScrollEffects();
  initMarquee();
  initDeviceSwitcher();
  initDesktopDemo();
  initResearchGrid();
  initDrawer();
});

/* ---------- Top & Mobile Navigation ---------- */
function initNavigation() {
  const nav = document.getElementById('siteNav');
  const toggleBtn = document.getElementById('mobileMenuBtn');
  const panel = document.getElementById('mobileNavPanel');

  if (toggleBtn && panel) {
    toggleBtn.addEventListener('click', () => {
      const open = panel.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', String(open));
      panel.setAttribute('aria-hidden', String(!open));
    });

    panel.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        panel.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        panel.setAttribute('aria-hidden', 'true');
      });
    });
  }

  window.addEventListener('scroll', () => {
    nav?.classList.toggle('scrolled', window.scrollY > 24);
  }, { passive: true });
}

/* ---------- Scroll Progress, Reveal & Active Pill Nav ---------- */
function initScrollEffects() {
  const progressBar = document.getElementById('scrollProgress');
  const heroStage = document.getElementById('heroStage');

  const onScroll = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
    if (progressBar) progressBar.style.width = `${pct}%`;

    // Subtle hero parallax depth
    if (heroStage && window.innerWidth > 900 && window.scrollY < 900) {
      heroStage.style.transform = `translateY(${window.scrollY * 0.04}px)`;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  // Intersection Observer for staggered reveals
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // Highlight active floating pill nav item
  const sectionIds = ['top', 'screens', 'devices', 'pillars', 'research'];
  const pillLinks = document.querySelectorAll('.pill-nav-item');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id || 'top';
        pillLinks.forEach(p => {
          p.classList.toggle('active', p.dataset.pill === id);
        });
      }
    });
  }, { threshold: 0.25, rootMargin: '-15% 0px -45% 0px' });

  sectionIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) sectionObserver.observe(el);
  });
}

/* ---------- Infinite Crawling 8-Screen Card Marquee ---------- */
function initMarquee() {
  const track = document.getElementById('marqueeTrack');
  const toggleBtn = document.getElementById('toggleMarqueeBtn');
  if (!track) return;

  const buildCard = (screen, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'screen-card';
    btn.setAttribute('aria-label', `Inspect ${screen.title}`);
    btn.innerHTML = `
      <div class="screen-card-media">
        <span class="screen-card-index">${screen.index}</span>
        <img src="${screen.img}" alt="${screen.title}" />
      </div>
      <div class="screen-card-body">
        <div>
          <div class="screen-card-title">${screen.short}</div>
          <div class="screen-card-sub">${screen.sub}</div>
        </div>
        <span class="screen-card-arrow" aria-hidden="true">→</span>
      </div>
    `;
    btn.addEventListener('click', () => openScreenDrawer(idx));
    return btn;
  };

  // Render 2 copies for seamless infinite horizontal crawl
  CUQTER_SCREENS.forEach((s, i) => track.appendChild(buildCard(s, i)));
  CUQTER_SCREENS.forEach((s, i) => track.appendChild(buildCard(s, i)));

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const paused = track.classList.toggle('paused');
      toggleBtn.textContent = paused ? 'Resume Stream' : 'Pause Stream';
      toggleBtn.setAttribute('aria-pressed', String(paused));
    });
  }
}

/* ---------- Mobile / Desktop Interactive Switcher ---------- */
function initDeviceSwitcher() {
  const viewBtns = document.querySelectorAll('.segmented-btn[data-view-target]');
  const panels = document.querySelectorAll('.view-panel');
  const tabsWrap = document.getElementById('mobileScreenTabs');

  viewBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.viewTarget;
      viewBtns.forEach(b => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      panels.forEach(p => p.classList.toggle('active', p.id === target));
    });
  });

  // Preload all 8 screenshots so slide changes have zero flash/flicker
  CUQTER_SCREENS.forEach(s => {
    const pre = new Image();
    pre.src = s.img;
  });

  if (tabsWrap) {
    CUQTER_SCREENS.forEach((screen, idx) => {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = `screen-tab-btn${idx === currentMobileIdx ? ' active' : ''}`;
      tab.textContent = `${screen.index} · ${screen.short}`;
      tab.addEventListener('click', () => renderMobileScreen(idx));
      tabsWrap.appendChild(tab);
    });
  }

  document.getElementById('prevMobileScreen')?.addEventListener('click', () => {
    renderMobileScreen((currentMobileIdx - 1 + CUQTER_SCREENS.length) % CUQTER_SCREENS.length, 'left');
  });

  document.getElementById('nextMobileScreen')?.addEventListener('click', () => {
    renderMobileScreen((currentMobileIdx + 1) % CUQTER_SCREENS.length, 'right');
  });

  document.getElementById('inspectCurrentScreenBtn')?.addEventListener('click', () => {
    openScreenDrawer(currentMobileIdx);
  });

  renderMobileScreen(currentMobileIdx, 'right');
}

function renderMobileScreen(idx, dirOverride) {
  const dir = dirOverride || (idx >= currentMobileIdx ? 'right' : 'left');
  currentMobileIdx = idx;
  const screen = CUQTER_SCREENS[idx];
  const img = document.getElementById('activePhoneImg');
  const tag = document.getElementById('activeScreenTag');
  const title = document.getElementById('activeScreenTitle');
  const desc = document.getElementById('activeScreenDesc');
  const bullets = document.getElementById('activeScreenBullets');
  const copyWrap = document.querySelector('.mobile-detail-copy');
  const animClass = dir === 'left' ? 'slide-in-left' : 'slide-in-right';

  if (img) {
    img.classList.remove('slide-in-left', 'slide-in-right');
    img.src = screen.img;
    img.alt = screen.title;
    void img.offsetWidth; // trigger reflow for smooth restart
    img.classList.add(animClass);
  }
  if (tag) tag.textContent = `Screen ${screen.index} / 08`;
  if (title) title.textContent = screen.title;
  if (desc) desc.textContent = screen.desc;
  if (bullets) {
    bullets.innerHTML = screen.bullets
      .map(b => `<div class="feature-bullet"><strong>${b.title}</strong><span>${b.sub}</span></div>`)
      .join('');
  }
  if (copyWrap) {
    copyWrap.classList.remove('slide-in-left', 'slide-in-right');
    void copyWrap.offsetWidth;
    copyWrap.classList.add(animClass);
  }

  document.querySelectorAll('#mobileScreenTabs .screen-tab-btn').forEach((tab, i) => {
    tab.classList.toggle('active', i === idx);
  });
}

/* ---------- Interactive Desktop Demo (WhatsApp-style Web Client) ---------- */
function initDesktopDemo() {
  const listEl = document.getElementById('desktopChatList');
  const searchInput = document.getElementById('desktopSearchInput');
  const composer = document.getElementById('desktopComposer');
  const msgInput = document.getElementById('desktopMsgInput');
  const aiBtn = document.getElementById('desktopAiBtn');

  const renderChatList = (filter = '') => {
    if (!listEl) return;
    const q = filter.trim().toLowerCase();
    listEl.innerHTML = '';
    DEMO_CHATS
      .filter(c => c.name.toLowerCase().includes(q) || c.preview.toLowerCase().includes(q))
      .forEach(chat => {
        const row = document.createElement('button');
        row.type = 'button';
        row.className = `d-chat-row${chat.id === activeChatId ? ' active' : ''}`;
        row.innerHTML = `
          <div class="d-avatar">${chat.initials}</div>
          <div class="d-chat-meta">
            <div class="d-chat-top">
              <span>${chat.name}</span>
              <span class="d-chat-time">${chat.time}</span>
            </div>
            <div class="d-chat-preview">${chat.preview}</div>
          </div>
        `;
        row.addEventListener('click', () => {
          activeChatId = chat.id;
          renderChatList(searchInput?.value || '');
          renderActiveChat();
        });
        listEl.appendChild(row);
      });
  };

  const renderActiveChat = () => {
    const chat = DEMO_CHATS.find(c => c.id === activeChatId) || DEMO_CHATS[0];
    const avatar = document.getElementById('dPaneAvatar');
    const name = document.getElementById('dPaneName');
    const status = document.getElementById('dPaneStatus');
    const messagesEl = document.getElementById('dMessages');

    if (avatar) avatar.textContent = chat.initials;
    if (name) name.textContent = chat.name;
    if (status) status.textContent = chat.status;
    if (messagesEl) {
      messagesEl.innerHTML = `<span class="msg-day-pill">Yesterday</span>`;
      chat.messages.forEach(m => {
        const bubble = document.createElement('div');
        bubble.className = `msg-bubble ${m.dir === 'out' ? 'msg-out' : 'msg-in'}`;
        if (m.image) {
          bubble.innerHTML = `
            <img src="${m.image}" alt="AI generated artwork preview" style="border-radius:12px; margin-bottom:8px; max-height:160px; width:100%; object-fit:cover;" />
            <div>${escapeHtml(m.text)}</div>
            <span class="msg-time">${m.time}</span>
          `;
        } else {
          bubble.innerHTML = `${escapeHtml(m.text)}<span class="msg-time">${m.time}</span>`;
        }
        messagesEl.appendChild(bubble);
      });
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }
  };

  searchInput?.addEventListener('input', e => renderChatList(e.target.value));

  composer?.addEventListener('submit', e => {
    e.preventDefault();
    const val = msgInput?.value.trim();
    if (!val) return;
    const chat = DEMO_CHATS.find(c => c.id === activeChatId);
    if (!chat) return;
    chat.messages.push({ dir: 'out', text: val, time: 'Now ✓✓' });
    chat.preview = val;
    chat.time = 'Now';
    msgInput.value = '';
    renderChatList(searchInput?.value || '');
    renderActiveChat();
  });

  aiBtn?.addEventListener('click', () => {
    const chat = DEMO_CHATS.find(c => c.id === activeChatId);
    if (!chat) return;
    chat.messages.push({
      dir: 'out',
      image: 'File/assets/ai_art_engine.jpg',
      text: 'Generated via Cuqter AI Studio ✨',
      time: 'Now ✓✓'
    });
    chat.preview = 'AI Artwork sent';
    chat.time = 'Now';
    renderChatList(searchInput?.value || '');
    renderActiveChat();
  });

  renderChatList();
  renderActiveChat();
}

function showDesktopToast(msg) {
  const messagesEl = document.getElementById('dMessages');
  if (!messagesEl) return;
  const pill = document.createElement('span');
  pill.className = 'msg-day-pill';
  pill.textContent = msg;
  messagesEl.appendChild(pill);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}
window.showDesktopToast = showDesktopToast;

/* ---------- Research & Future Analysis Grid ---------- */
function initResearchGrid() {
  const grid = document.getElementById('researchGrid');
  if (!grid) return;

  RESEARCH_BRIEFS.forEach((item, idx) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'research-card reveal';
    card.innerHTML = `
      <div class="research-meta">
        <span>${item.category}</span>
        <span class="research-metric">${item.metric}</span>
      </div>
      <h3>${item.title}</h3>
      <p>${item.summary}</p>
      <div class="research-footer">
        <span>Read full analysis</span>
        <span aria-hidden="true">→</span>
      </div>
    `;
    card.addEventListener('click', () => openResearchDrawer(idx));
    grid.appendChild(card);
  });

  // Trigger reveal observer on dynamically added cards
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  grid.querySelectorAll('.reveal').forEach(el => obs.observe(el));

  // Wire pillar cards
  document.querySelectorAll('[data-open-research]').forEach(el => {
    el.addEventListener('click', () => {
      openResearchDrawer(Number(el.dataset.openResearch) || 0);
    });
  });

  document.querySelectorAll('[data-open-screen]').forEach(el => {
    el.addEventListener('click', () => {
      openScreenDrawer(Number(el.dataset.openScreen) || 0);
    });
  });
}

/* ---------- Pop-Up Slide-Over Side Drawer ---------- */
function initDrawer() {
  const backdrop = document.getElementById('drawerBackdrop');
  const closeBtn = document.getElementById('closeDrawerBtn');
  const prevBtn = document.getElementById('drawerPrevBtn');
  const nextBtn = document.getElementById('drawerNextBtn');

  backdrop?.addEventListener('click', closeDrawer);
  closeBtn?.addEventListener('click', closeDrawer);

  prevBtn?.addEventListener('click', () => {
    if (activeDrawerMode === 'screen') {
      openScreenDrawer((activeDrawerIdx - 1 + CUQTER_SCREENS.length) % CUQTER_SCREENS.length);
    } else {
      openResearchDrawer((activeDrawerIdx - 1 + RESEARCH_BRIEFS.length) % RESEARCH_BRIEFS.length);
    }
  });

  nextBtn?.addEventListener('click', () => {
    if (activeDrawerMode === 'screen') {
      openScreenDrawer((activeDrawerIdx + 1) % CUQTER_SCREENS.length);
    } else {
      openResearchDrawer((activeDrawerIdx + 1) % RESEARCH_BRIEFS.length);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });
}

function openScreenDrawer(idx) {
  activeDrawerMode = 'screen';
  activeDrawerIdx = idx;
  const item = CUQTER_SCREENS[idx];

  document.getElementById('drawerEyebrow').textContent = `App Screen ${item.index} · Cuqter v1.5.119`;
  document.getElementById('drawerTitle').textContent = item.title;
  document.getElementById('drawerCounter').textContent = `${idx + 1} / ${CUQTER_SCREENS.length}`;

  document.getElementById('drawerBody').innerHTML = `
    <div class="drawer-preview-frame">
      <img src="${item.img}" alt="${item.title}" />
    </div>
    <p class="drawer-copy">${item.desc}</p>
    <ul class="drawer-highlights">
      ${item.bullets.map(b => `<li><strong>${b.title}</strong> — <span style="color:var(--text-secondary);">${b.sub}</span></li>`).join('')}
    </ul>
  `;

  showDrawer();
}

function openResearchDrawer(idx) {
  activeDrawerMode = 'research';
  activeDrawerIdx = idx;
  const item = RESEARCH_BRIEFS[idx];

  document.getElementById('drawerEyebrow').textContent = item.category;
  document.getElementById('drawerTitle').textContent = item.title;
  document.getElementById('drawerCounter').textContent = `${idx + 1} / ${RESEARCH_BRIEFS.length}`;

  document.getElementById('drawerBody').innerHTML = `
    <div class="drawer-preview-frame wide">
      <img src="${item.img}" alt="${item.title}" />
    </div>
    <p class="drawer-copy">${item.body}</p>
    <ul class="drawer-highlights">
      ${item.highlights.map(h => `<li>${h}</li>`).join('')}
    </ul>
  `;

  showDrawer();
}

function showDrawer() {
  const drawer = document.getElementById('sideDrawer');
  const backdrop = document.getElementById('drawerBackdrop');
  drawer?.classList.add('open');
  backdrop?.classList.add('open');
  drawer?.setAttribute('aria-hidden', 'false');
  backdrop?.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeDrawer() {
  const drawer = document.getElementById('sideDrawer');
  const backdrop = document.getElementById('drawerBackdrop');
  drawer?.classList.remove('open');
  backdrop?.classList.remove('open');
  drawer?.setAttribute('aria-hidden', 'true');
  backdrop?.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}
