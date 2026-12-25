// 모아루트 (MOA ROUTE) — 모바일·태블릿·PC 완전 반응형 애플리케이션 엔진

window.app = (() => {
  const DATA = window.MOA_DATA;
  const STORE = window.MOA_STORE;

  const ui = {
    selectedVideoId: 'ep1',
    studySubTab: 'game',
    sheetFilterLang: 'all',
    sheetFilterArea: 'all',
    sheetFilterLevel: 'all',
    sheetSearch: '',
    currentPdfSheetId: null,
    quizIndex: 0,
    quizSelected: null,
    showQuizHint: false,
    selectedMoodId: 'light',
    selectedServiceId: 'parent-counseling',
    selectedConcerns: ['기초 해독 · 받침 읽기', '발표 · 정서 자신감'],
    lastCreatedBooking: null
  };

  function t(key) {
    const lang = STORE.get().uiLang || 'ko';
    return (DATA.I18N[lang] && DATA.I18N[lang][key]) || DATA.I18N.ko[key] || '';
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(title, subtitle = '', tone = 'emerald') {
    const box = document.getElementById('toast-container');
    if (!box) return;
    const colors = {
      emerald: 'bg-emerald-900/95 border-emerald-400/40 text-white',
      amber: 'bg-amber-950/95 border-amber-400/50 text-amber-50',
      navy: 'bg-slate-900/95 border-slate-600 text-white'
    };
    const el = document.createElement('div');
    el.className = `pointer-events-auto w-full sm:w-auto sm:max-w-xs px-4 py-3 rounded-2xl border shadow-xl backdrop-blur-md fade-up ${colors[tone] || colors.emerald}`;
    el.innerHTML = `
      <div class="text-sm font-extrabold">${title}</div>
      ${subtitle ? `<div class="text-xs opacity-90 mt-0.5">${subtitle}</div>` : ''}
    `;
    box.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 2800);
  }

  function speakKorean(text) {
    if (!('speechSynthesis' in window)) {
      showToast('🔊 음성 안내', '이 브라우저에서는 음성 읽기를 지원하지 않아요.', 'navy');
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'ko-KR';
    utter.rate = STORE.get().speechSlow ? 0.74 : 1.0;
    utter.pitch = 1.02;
    window.speechSynthesis.speak(utter);
  }

  function toggleSpeechRate() {
    const slow = !STORE.get().speechSlow;
    STORE.update({ speechSlow: slow });
    showToast(slow ? '🐢 천천히 듣기' : '🐇 보통 속도', '', 'navy');
    render();
  }

  function renderChrome() {
    const st = STORE.get();
    const lv = STORE.getLevelInfo();

    const langSel = document.getElementById('global-lang-select');
    if (langSel && langSel.options.length === 0) {
      langSel.innerHTML = DATA.LANGUAGES.map(
        l => `<option value="${l.code}">${l.flag} ${l.native}</option>`
      ).join('');
    }
    if (langSel) langSel.value = st.uiLang || 'ko';

    const lvBadge = document.getElementById('header-lv-badge');
    const nameEl = document.getElementById('header-student-name');
    if (lvBadge) lvBadge.textContent = `LV.${lv.level}`;
    if (nameEl) nameEl.textContent = st.studentName;

    const aboutBtn = document.getElementById('header-about-btn');
    const aboutLabel = document.getElementById('header-about-label');
    if (aboutLabel) aboutLabel.textContent = t('navAbout') || '소개';
    if (aboutBtn) {
      aboutBtn.className = st.activeTab === 'about'
        ? 'flex items-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-xl bg-teal-700 text-white border border-teal-700 shadow-sm transition shrink-0'
        : 'flex items-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200/80 text-teal-900 transition shrink-0';
    }

    const navItems = [
      { id: 'home', icon: '🏠', label: t('navHome'), short: '홈' },
      { id: 'video', icon: '🎬', label: t('navVideo'), short: '영상' },
      { id: 'study', icon: '🎮', label: t('navStudy'), short: '학습' },
      { id: 'mind', icon: '💛', label: t('navMind'), short: '마음' },
      { id: 'doctor', icon: '🎓', label: t('navDoctor'), short: '박사님', special: true },
      { id: 'teacher', icon: '📊', label: t('navTeacher'), short: '리포트' }
    ];

    const desktopNav = document.getElementById('desktop-nav');
    if (desktopNav) {
      desktopNav.innerHTML = navItems.map(item => {
        const active = st.activeTab === item.id;
        let cls = 'px-3.5 py-2 rounded-xl text-sm font-bold transition flex items-center gap-1.5 whitespace-nowrap ';
        if (active) {
          cls += item.special
            ? 'bg-slate-900 text-amber-300 shadow-sm'
            : 'bg-white text-teal-800 shadow-sm';
        } else {
          cls += item.special
            ? 'text-slate-700 hover:bg-amber-50'
            : 'text-slate-600 hover:text-slate-900 hover:bg-white/60';
        }
        return `<button onclick="app.navigate('${item.id}')" class="${cls}"><span>${item.icon}</span><span>${item.label}</span></button>`;
      }).join('');
    }

    const mobileNav = document.getElementById('mobile-nav');
    if (mobileNav) {
      mobileNav.innerHTML = navItems.map(item => {
        const active = st.activeTab === item.id;
        return `
          <button onclick="app.navigate('${item.id}')"
                  class="flex flex-col items-center justify-center py-1 px-0.5 rounded-xl transition min-w-0 ${active ? 'bg-teal-50 text-teal-800 font-extrabold' : 'text-slate-500 font-semibold'}">
            <span class="text-base leading-none">${item.icon}</span>
            <span class="text-[10px] leading-tight mt-1 whitespace-nowrap truncate max-w-full">${item.short}</span>
          </button>
        `;
      }).join('');
    }
  }

  // =========================================================================
  // 1. 탐험 본부 (HOME) — 모바일·PC 완전 반응형
  // =========================================================================
  function renderHome() {
    const st = STORE.get();
    const lv = STORE.getLevelInfo();
    const q = STORE.getTodayQuestStatus();

    const quests = [
      {
        done: q.videoDone,
        icon: '🎬',
        title: '영상 보기',
        stat: `${st.completedVideos.length} / 4`,
        xp: '+50 XP',
        bg: 'bg-emerald-50/80',
        action: `app.navigate('video')`
      },
      {
        done: q.gameDone,
        icon: '🎮',
        title: '한글 게임',
        stat: `${st.completedQuizzes.length} / ${DATA.QUICK_QUIZZES.length}`,
        xp: '+100 XP',
        bg: 'bg-amber-50/80',
        action: `app.goStudy('game')`
      },
      {
        done: q.sheetDone,
        icon: '📄',
        title: '학습지',
        stat: `${st.completedSheets.length}장 완료`,
        xp: '+80 XP',
        bg: 'bg-sky-50/80',
        action: `app.goStudy('sheets')`
      },
      {
        done: q.mindDone,
        icon: '💛',
        title: '마음 체크',
        stat: q.mindDone ? '오늘 완료' : '1분 체크',
        xp: '+70 XP',
        bg: 'bg-violet-50/80',
        action: `app.navigate('mind')`
      }
    ];

    return `
      <div class="space-y-7 sm:space-y-10 fade-up">
        <!-- 히어로: 모바일에서 캐릭터가 예쁘게 위/아래 배치되고 절대 깨지지 않음 -->
        <section class="hero-adventure-bg rounded-3xl sm:rounded-[2.25rem] p-5 sm:p-9 lg:p-11 text-white shadow-xl overflow-hidden">
          <div class="relative z-10 flex flex-col-reverse lg:flex-row items-center justify-between gap-6 sm:gap-8">
            <div class="space-y-4 sm:space-y-6 w-full lg:max-w-xl text-center lg:text-left min-w-0">
              <div class="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-sm text-xs sm:text-sm font-bold">
                <span>🔥 ${st.streak}일 연속</span>
                <span class="opacity-40">|</span>
                <span class="text-amber-300">🌱 ${st.seeds}</span>
              </div>

              <div>
                <h1 class="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-snug">
                  <span class="text-amber-300">${escapeHtml(st.studentName)}</span>,<br />
                  ${t('heroGreeting')}
                </h1>
                <p class="text-sm sm:text-lg text-teal-100/90 mt-2 sm:mt-3 font-medium">
                  ${t('heroSub')}
                </p>
              </div>

              <!-- XP 게이지 -->
              <div class="space-y-2 max-w-md mx-auto lg:mx-0">
                <div class="flex items-center justify-between text-xs sm:text-sm font-bold">
                  <span class="flex items-center gap-2">
                    <span class="font-display px-2 py-0.5 rounded-lg bg-amber-400 text-slate-950 font-extrabold">LV.${lv.level}</span>
                    <span>${lv.title}</span>
                  </span>
                  <span class="font-display text-amber-300">${lv.xp} XP</span>
                </div>
                <div class="w-full h-3 sm:h-3.5 rounded-full bg-white/20 overflow-hidden">
                  <div class="h-full rounded-full bg-gradient-to-r from-amber-300 to-emerald-300 transition-all duration-500" style="width:${Math.max(12, lv.percent)}%"></div>
                </div>
              </div>

              <div class="flex flex-col sm:flex-row justify-center lg:justify-start gap-2.5 sm:gap-3 pt-1">
                <button onclick="app.goStudy('game')" class="w-full sm:w-auto px-6 py-3.5 sm:py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm sm:text-base shadow-lg transition">
                  🎮 게임 시작하기 →
                </button>
                <button onclick="app.navigate('video')" class="w-full sm:w-auto px-6 py-3.5 sm:py-4 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-bold text-sm sm:text-base backdrop-blur-sm transition">
                  🎬 모아 영상
                </button>
              </div>
            </div>

            <!-- 춤추는 탐험 대장 모아 GIF (클릭 시 모아·플랫폼 소개로 이동) -->
            <div class="shrink-0 flex flex-col items-center gap-2.5">
              <button onclick="app.navigate('about')" class="group relative w-40 h-40 sm:w-52 sm:h-52 lg:w-64 lg:h-64 rounded-3xl sm:rounded-[2.5rem] bg-white p-2 sm:p-2.5 shadow-2xl border-4 border-amber-300/80 overflow-hidden transition hover:scale-[1.02]" title="모아와 플랫폼 소개 보기">
                <img src="./assets/moa-dance.gif" alt="춤추는 탐험 대장 모아" class="w-full h-full object-cover rounded-2xl sm:rounded-[2rem]" />
              </button>
              <button onclick="app.navigate('about')" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-extrabold text-amber-200 backdrop-blur-sm transition">
                <img src="./assets/moa-info-icon.svg" alt="" class="w-4 h-4 rounded-sm" />
                <span>모아 & 플랫폼 소개 →</span>
              </button>
            </div>
          </div>
        </section>

        <!-- 오늘의 미션 4개 -->
        <section class="space-y-4 sm:space-y-5">
          <div class="flex items-center justify-between gap-2">
            <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900">🗺️ ${t('todayQuestTitle')}</h2>
            <div class="flex items-center gap-1.5 shrink-0">
              ${[0, 1, 2, 3].map(i => `
                <span class="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full ${i < q.count ? 'bg-emerald-500' : 'bg-slate-200'}"></span>
              `).join('')}
              <span class="ml-1.5 text-xs sm:text-sm font-extrabold text-teal-700">${q.count} / 4</span>
            </div>
          </div>

          <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            ${quests.map(item => `
              <button onclick="${item.action}"
                      class="quest-card text-center bg-white rounded-3xl sm:rounded-[2rem] p-4 sm:p-7 border-2 ${item.done ? 'border-emerald-400' : 'border-transparent shadow-sm hover:border-teal-300'} flex flex-col items-center gap-3 sm:gap-4 min-w-0">
                <div class="w-14 h-14 sm:w-20 sm:h-20 rounded-2xl sm:rounded-3xl ${item.bg} flex items-center justify-center text-3xl sm:text-4xl">
                  ${item.icon}
                </div>
                <div class="min-w-0">
                  <div class="text-base sm:text-lg font-extrabold text-slate-900 truncate">${item.title}</div>
                  <div class="text-xs sm:text-sm font-bold text-slate-400 mt-0.5">${item.stat}</div>
                </div>
                <span class="px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-extrabold whitespace-nowrap ${item.done ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
                  ${item.done ? '✅ 완료!' : item.xp}
                </span>
              </button>
            `).join('')}
          </div>
        </section>

        <!-- 10초 오늘의 기분: 모바일에서도 5개 한 줄 깔끔 정렬 -->
        <section class="bg-white rounded-3xl sm:rounded-[2rem] p-5 sm:p-8 shadow-sm space-y-4 sm:space-y-5">
          <div class="flex items-center justify-between gap-2">
            <h2 class="text-lg sm:text-2xl font-extrabold text-slate-900">💛 지금 내 기분은?</h2>
            <button onclick="app.navigate('mind')" class="text-xs sm:text-sm font-bold text-violet-700 hover:underline whitespace-nowrap">마음 탐험대 →</button>
          </div>
          <div class="grid grid-cols-5 gap-1 sm:gap-3.5">
            ${DATA.QUICK_MOODS.map(m => `
              <button onclick="app.quickCheckMood('${m.id}')"
                      class="mood-tile rounded-2xl sm:rounded-3xl py-2.5 px-0.5 sm:p-5 bg-slate-50 hover:bg-violet-50 border-2 border-transparent hover:border-violet-300 flex flex-col items-center justify-center gap-1.5 sm:gap-2.5 min-w-0">
                <span class="text-2xl sm:text-5xl leading-none">${m.emoji}</span>
                <span class="text-[10px] sm:text-sm font-extrabold text-slate-800 whitespace-nowrap">${m.short}</span>
              </button>
            `).join('')}
          </div>
        </section>

        <!-- 4개 탐험 루트 지도 -->
        <section class="space-y-4 sm:space-y-5">
          <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900">🧭 나의 한글 루트</h2>
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            ${DATA.CHAPTERS.map((ch, idx) => {
              const progress = idx === 0 ? 75 : idx === 1 ? 50 : idx === 2 ? 25 : (st.mindChecks.length > 0 ? 60 : 20);
              return `
                <button onclick="app.navigate('${ch.targetTab}')"
                        class="quest-card text-left rounded-3xl sm:rounded-[2rem] p-4 sm:p-6 border ${ch.softBg} flex flex-col justify-between gap-4 sm:gap-5 min-w-0">
                  <div class="flex items-center justify-between gap-1">
                    <span class="text-3xl sm:text-4xl">${ch.icon}</span>
                    <span class="font-display text-[10px] sm:text-xs font-extrabold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-white text-slate-600 whitespace-nowrap">R${ch.num}</span>
                  </div>
                  <div class="min-w-0">
                    <h3 class="text-sm sm:text-lg font-extrabold text-slate-900 truncate">${ch.title}</h3>
                    <div class="text-[11px] sm:text-xs font-bold text-slate-500 mt-0.5 truncate">🏅 ${ch.badge}</div>
                  </div>
                  <div class="space-y-1">
                    <div class="w-full h-2 sm:h-2.5 rounded-full bg-white/90 overflow-hidden">
                      <div class="h-full rounded-full bg-gradient-to-r ${ch.color}" style="width:${progress}%"></div>
                    </div>
                    <div class="text-right font-display text-[11px] sm:text-xs font-extrabold text-slate-600">${progress}%</div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        </section>

        <!-- 학부모 · 정광조 박사 센터 배너 -->
        <section class="doctor-hero-bg rounded-3xl sm:rounded-[2rem] p-6 sm:p-9 text-white shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-5 sm:gap-6">
          <div class="space-y-2">
            <div class="inline-flex items-center gap-1.5 text-amber-300 text-xs sm:text-sm font-extrabold">
              <span>🎓</span> 서울대학교 특수교육학 박사 · 현직 청담고 특수학급 교사
            </div>
            <h2 class="text-xl sm:text-3xl font-extrabold">${t('parentBannerTitle')}</h2>
            <p class="text-xs sm:text-base text-slate-300 leading-relaxed">${t('parentBannerDesc')}</p>
          </div>
          <button onclick="app.navigate('doctor')" class="w-full md:w-auto text-center px-6 py-3.5 sm:py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm sm:text-base shadow-lg transition shrink-0">
            ${t('parentBannerBtn')} →
          </button>
        </section>
      </div>
    `;
  }

  // =========================================================================
  // 2. 모아 시네마 (영상 16편)
  // =========================================================================
  function renderVideo() {
    const st = STORE.get();
    const activeVideo = DATA.VIDEOS.find(v => v.id === ui.selectedVideoId) || DATA.VIDEOS[0];
    const videoLangs = [
      { code: 'vi', flag: '🇻🇳', label: 'Tiếng Việt' },
      { code: 'zh', flag: '🇨🇳', label: '中文' },
      { code: 'ru', flag: '🇷🇺', label: 'Русский' },
      { code: 'en', flag: '🇺🇸', label: 'English' }
    ];
    const vLang = activeVideo.files[st.videoLang] ? st.videoLang : 'vi';
    const srcPath = encodeURI(activeVideo.files[vLang]);
    const isDone = st.completedVideos.includes(activeVideo.id);
    const isShorts = activeVideo.format === 'shorts';

    return `
      <div class="space-y-6 sm:space-y-8 fade-up">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
          <h1 class="text-xl sm:text-3xl font-extrabold text-slate-900">🎬 모아 시네마</h1>
          <div class="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
            ${videoLangs.map(l => `
              <button onclick="app.setVideoLang('${l.code}')"
                      class="px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition text-center ${vLang === l.code ? 'bg-teal-600 text-white shadow-md' : 'bg-white text-slate-700 hover:bg-slate-100 shadow-sm'}">
                ${l.flag} ${l.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 items-start">
          <!-- 메인 플레이어 -->
          <div class="lg:col-span-8 bg-white rounded-3xl sm:rounded-[2rem] p-4 sm:p-7 shadow-sm space-y-4 sm:space-y-5">
            <div class="bg-slate-950 rounded-2xl sm:rounded-3xl overflow-hidden flex items-center justify-center ${isShorts ? 'py-4 px-4 bg-gradient-to-b from-slate-900 to-teal-950' : ''}">
              <video id="moa-video-player" key="${srcPath}" controls playsinline
                     onended="app.completeVideo('${activeVideo.id}', ${activeVideo.xp})"
                     class="${isShorts ? 'shorts-frame rounded-2xl shadow-2xl bg-black' : 'landscape-frame bg-black'}">
                <source src="${srcPath}" type="video/mp4" />
              </video>
            </div>

            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
              <div class="min-w-0">
                <h2 class="text-lg sm:text-2xl font-extrabold text-slate-900">${activeVideo.emoji} ${activeVideo.title}</h2>
                <p class="text-xs sm:text-sm text-slate-500 mt-1">${activeVideo.subtitle}</p>
              </div>
              <button onclick="app.completeVideo('${activeVideo.id}', ${activeVideo.xp})"
                      class="w-full sm:w-auto px-6 py-3.5 rounded-2xl font-extrabold text-sm transition shrink-0 ${isDone ? 'bg-emerald-100 text-emerald-800' : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md'}">
                ${isDone ? '✅ 시청 완료' : `✅ 다 봤어요 (+${activeVideo.xp} XP)`}
              </button>
            </div>
          </div>

          <!-- 에피소드 목록 -->
          <div class="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            ${DATA.VIDEOS.map(v => {
              const selected = v.id === activeVideo.id;
              const done = st.completedVideos.includes(v.id);
              return `
                <button onclick="app.selectVideo('${v.id}')"
                        class="w-full text-left quest-card p-4 sm:p-5 rounded-2xl sm:rounded-3xl transition flex items-center gap-3.5 min-w-0 ${selected ? 'bg-teal-600 text-white shadow-lg' : 'bg-white text-slate-900 shadow-sm'}">
                  <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl shrink-0 flex items-center justify-center text-2xl sm:text-3xl ${selected ? 'bg-white/20' : 'bg-slate-100'}">
                    ${v.emoji}
                  </div>
                  <div class="min-w-0 flex-1">
                    <div class="flex items-center justify-between gap-2">
                      <span class="font-display text-[11px] sm:text-xs font-extrabold ${selected ? 'text-amber-300' : 'text-teal-700'}">${v.formatLabel}</span>
                      ${done ? `<span class="text-xs font-extrabold ${selected ? 'text-emerald-200' : 'text-emerald-600'}">✅</span>` : ''}
                    </div>
                    <div class="text-sm sm:text-base font-extrabold mt-0.5 truncate">${v.title}</div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 3. 게임존 & 61종 학습지 도서관
  // =========================================================================
  function renderStudy() {
    const isGame = ui.studySubTab === 'game';
    return `
      <div class="space-y-6 sm:space-y-8 fade-up">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
          <h1 class="text-xl sm:text-3xl font-extrabold text-slate-900">🎮 게임 & 학습지</h1>
          <div class="grid grid-cols-2 sm:inline-flex bg-white p-1.5 rounded-2xl shadow-sm shrink-0">
            <button onclick="app.goStudy('game')" class="px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition ${isGame ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
              🎮 한글 게임
            </button>
            <button onclick="app.goStudy('sheets')" class="px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition ${!isGame ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
              📄 학습지 (61)
            </button>
          </div>
        </div>

        ${isGame ? renderGameZone() : renderWorksheetLibrary()}
      </div>
    `;
  }

  function renderGameZone() {
    const st = STORE.get();
    const quiz = DATA.QUICK_QUIZZES[ui.quizIndex % DATA.QUICK_QUIZZES.length];
    const hintLang = quiz.hints[st.studentLang] ? st.studentLang : 'vi';
    const answered = ui.quizSelected !== null;
    const isCorrect = ui.quizSelected === quiz.answer;

    return `
      <div class="space-y-6 sm:space-y-8">
        <!-- 스피드 한글 퀴즈 -->
        <section class="bg-white rounded-3xl sm:rounded-[2rem] p-5 sm:p-9 shadow-sm space-y-5 sm:space-y-7">
          <div class="flex flex-wrap items-center justify-between gap-2.5">
            <div class="flex items-center gap-2 sm:gap-3 min-w-0">
              <span class="text-2xl sm:text-3xl">${quiz.emoji}</span>
              <h2 class="text-lg sm:text-2xl font-extrabold text-slate-900 truncate">${quiz.category}</h2>
              <span class="font-display text-xs sm:text-sm font-extrabold px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 shrink-0">${ui.quizIndex + 1}/${DATA.QUICK_QUIZZES.length}</span>
            </div>
            <div class="flex items-center gap-2">
              <button onclick="app.toggleSpeechRate()" class="px-3 sm:px-4 py-2 rounded-xl sm:rounded-2xl bg-amber-50 text-amber-900 text-xs sm:text-sm font-bold hover:bg-amber-100 transition whitespace-nowrap">
                ${st.speechSlow ? '🐢 천천히' : '🐇 보통'}
              </button>
              <button onclick="app.speakKorean('${escapeHtml(quiz.speakText)}')" class="px-4 sm:px-5 py-2 rounded-xl sm:rounded-2xl bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-extrabold shadow-sm transition whitespace-nowrap">
                🔊 듣기
              </button>
            </div>
          </div>

          <div class="bg-gradient-to-br from-slate-900 to-teal-950 rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-center text-white space-y-3 sm:space-y-4">
            <p class="text-xs sm:text-base text-teal-200 font-bold">${quiz.prompt}</p>
            <div class="text-2xl sm:text-5xl font-extrabold tracking-wide py-2 break-words">${quiz.word}</div>
            <div>
              <button onclick="app.toggleQuizHint()" class="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs sm:text-sm font-bold transition">
                🌐 힌트 ${ui.showQuizHint ? '닫기' : '보기'}
              </button>
              ${ui.showQuizHint ? `
                <div class="mt-3 inline-block px-4 py-2 rounded-xl bg-amber-400/20 text-amber-200 text-sm sm:text-base font-bold">
                  💡 ${escapeHtml(quiz.hints[hintLang])}
                </div>
              ` : ''}
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            ${quiz.options.map((opt, idx) => {
              let btnCls = 'p-4 sm:p-5 rounded-2xl border-2 text-left font-extrabold text-base sm:text-xl transition ';
              if (!answered) {
                btnCls += 'border-slate-200 bg-slate-50/50 hover:border-teal-500 hover:bg-teal-50 text-slate-900';
              } else if (idx === quiz.answer) {
                btnCls += 'border-emerald-500 bg-emerald-50 text-emerald-900';
              } else if (idx === ui.quizSelected) {
                btnCls += 'border-rose-400 bg-rose-50 text-rose-800';
              } else {
                btnCls += 'border-slate-100 bg-slate-50 text-slate-400';
              }
              return `<button onclick="app.answerQuiz(${idx})" class="${btnCls}">${opt}</button>`;
            }).join('')}
          </div>

          ${answered ? `
            <div class="p-4 sm:p-5 rounded-2xl ${isCorrect ? 'bg-emerald-50 text-emerald-950' : 'bg-amber-50 text-amber-950'} flex flex-col sm:flex-row sm:items-center justify-between gap-3 fade-up">
              <div class="text-sm sm:text-base font-bold">
                ${isCorrect ? '🎉 정답! +35 XP' : '💪 한 번 더 기억해 보자!'} — <span class="font-medium">${quiz.explain}</span>
              </div>
              <button onclick="app.nextQuiz()" class="w-full sm:w-auto px-6 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-extrabold shrink-0">
                다음 문제 →
              </button>
            </div>
          ` : ''}
        </section>

        <!-- 기존 한글 타자 게임 -->
        <section class="bg-white rounded-3xl sm:rounded-[2rem] shadow-sm overflow-hidden">
          <div class="px-4 sm:px-6 py-4 sm:py-5 bg-amber-50/70 flex flex-wrap items-center justify-between gap-3">
            <h2 class="text-base sm:text-xl font-extrabold text-slate-900">🏫 우리 동네 한글 타자 게임</h2>
            <a href="../한글타자앱_v2.html" target="_blank" class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-extrabold transition">
              크게 열기 ↗
            </a>
          </div>
          <iframe src="../한글타자앱_v2.html" class="w-full h-[72vh] min-h-[520px] max-h-[680px] border-0 bg-slate-50" title="우리 동네 한글 타자 게임"></iframe>
        </section>
      </div>
    `;
  }

  function renderWorksheetLibrary() {
    const st = STORE.get();
    const langChips = [
      { code: 'all', label: '🌐 전체' },
      { code: 'vi', label: '🇻🇳 베트남어' },
      { code: 'zh', label: '🇨🇳 중국어' },
      { code: 'my', label: '🇲🇲 미얀마어' },
      { code: 'km', label: '🇰🇭 크메르어' },
      { code: 'ko', label: '🇰🇷 공통' }
    ];
    const levels = ['all', '하', '중', '중·하', '상'];

    const filtered = DATA.WORKSHEETS.filter(w => {
      if (ui.sheetFilterLang !== 'all' && w.lang !== ui.sheetFilterLang) return false;
      if (ui.sheetFilterLevel !== 'all' && w.level !== ui.sheetFilterLevel) return false;
      if (ui.sheetSearch) {
        const q = ui.sheetSearch.toLowerCase();
        const hay = `${w.folder} ${w.topic} ${w.area} ${w.level} ${w.title}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const levelStyle = {
      '하': 'bg-sky-100 text-sky-800',
      '중': 'bg-amber-100 text-amber-800',
      '중·하': 'bg-indigo-100 text-indigo-800',
      '상': 'bg-rose-100 text-rose-800'
    };

    const langFlag = { vi: '🇻🇳', zh: '🇨🇳', my: '🇲🇲', km: '🇰🇭', ko: '🇰🇷' };

    return `
      <div class="space-y-5 sm:space-y-6">
        <!-- 필터 바 (모바일 가로 스와이프 칩) -->
        <div class="bg-white rounded-3xl sm:rounded-[2rem] p-4 sm:p-6 shadow-sm space-y-3.5 sm:space-y-4">
          <div class="flex overflow-x-auto no-scrollbar sm:flex-wrap gap-2 pb-0.5">
            ${langChips.map(c => `
              <button onclick="app.setSheetFilter('lang', '${c.code}')"
                      class="shrink-0 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition whitespace-nowrap ${ui.sheetFilterLang === c.code ? 'bg-teal-600 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}">
                ${c.label}
              </button>
            `).join('')}
          </div>

          <div class="flex flex-col sm:flex-row gap-3 sm:items-center justify-between pt-1">
            <div class="flex overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-1.5 sm:gap-2">
              ${levels.map(lv => `
                <button onclick="app.setSheetFilter('level', '${lv}')"
                        class="shrink-0 px-3 sm:px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap ${ui.sheetFilterLevel === lv ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
                  ${lv === 'all' ? '모든 수준' : `${lv}수준`}
                </button>
              `).join('')}
            </div>

            <input id="sheet-search-input" type="text" value="${escapeHtml(ui.sheetSearch)}" oninput="app.setSheetSearch(this.value)"
                   placeholder="🔍 검색 (받침, 연음, 종이비행기)"
                   class="w-full sm:w-64 px-4 py-2.5 rounded-2xl bg-slate-100 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-teal-500" />
          </div>
        </div>

        <div class="flex items-center justify-between px-1 text-xs sm:text-sm font-bold text-slate-500">
          <span>총 <strong class="text-teal-700">${filtered.length}</strong>개 학습지</span>
          <span class="text-emerald-700">✅ 완료 ${st.completedSheets.length}장</span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          ${filtered.map(w => {
            const done = st.completedSheets.includes(w.id);
            const encodedPath = encodeURI(w.path);
            return `
              <div class="quest-card bg-white rounded-3xl p-5 sm:p-6 border-2 ${done ? 'border-emerald-300' : 'border-transparent shadow-sm'} flex flex-col justify-between gap-4 sm:gap-5">
                <div class="space-y-2.5">
                  <div class="flex items-center justify-between">
                    <span class="text-2xl">${langFlag[w.lang] || '📄'}</span>
                    <span class="px-3 py-1 rounded-full text-xs font-extrabold ${levelStyle[w.level] || 'bg-slate-100 text-slate-700'}">${w.level}수준</span>
                  </div>
                  <div>
                    <h3 class="text-base sm:text-lg font-extrabold text-slate-900">${w.title}</h3>
                    <div class="text-xs font-bold text-slate-400 mt-0.5">${w.folder} · ${w.area}</div>
                  </div>
                </div>

                <div class="flex items-center gap-2">
                  <button onclick="app.openPdfModal('${w.id}')" class="flex-1 py-2.5 sm:py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-extrabold transition whitespace-nowrap">
                    👁️ 보기
                  </button>
                  <a href="${encodedPath}" download class="px-3.5 py-2.5 sm:py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-bold transition" title="다운로드">
                    ⬇️
                  </a>
                  <button onclick="app.toggleSheetDone('${w.id}')" class="px-3.5 py-2.5 sm:py-3 rounded-2xl text-xs sm:text-sm font-extrabold transition whitespace-nowrap ${done ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 hover:bg-amber-200 text-amber-900'}">
                    ${done ? '✅' : '+80'}
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 4. 마음 탐험대
  // =========================================================================
  function renderMind() {
    const st = STORE.get();
    return `
      <div class="space-y-6 sm:space-y-8 fade-up">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h1 class="text-xl sm:text-3xl font-extrabold text-slate-900">💛 마음 탐험대</h1>
          <a href="../마음탐험대_4-6학년.html" target="_blank" class="px-4 sm:px-5 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-extrabold transition">
            인쇄 / 새 탭 ↗
          </a>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 items-start">
          <div class="lg:col-span-8 bg-white rounded-3xl sm:rounded-[2rem] shadow-sm overflow-hidden">
            <iframe src="../마음탐험대_4-6학년.html" class="w-full h-[70vh] min-h-[500px] max-h-[650px] border-0 bg-[#f4f7ed]" title="마음 탐험대"></iframe>
          </div>

          <div class="lg:col-span-4 space-y-5">
            <div class="bg-white rounded-3xl sm:rounded-[2rem] p-5 sm:p-6 shadow-sm space-y-4 sm:space-y-5">
              <h3 class="text-base sm:text-lg font-extrabold text-slate-900">📝 오늘의 마음 기록</h3>
              <div class="grid grid-cols-5 gap-1">
                ${DATA.QUICK_MOODS.map(m => `
                  <button onclick="app.selectMoodChip('${m.id}')"
                          class="py-2 px-0.5 rounded-2xl flex flex-col items-center gap-1 transition min-w-0 ${ui.selectedMoodId === m.id ? 'bg-violet-600 text-white shadow-md' : 'bg-slate-100 text-slate-700 hover:bg-violet-50'}">
                    <span class="text-xl sm:text-2xl leading-none">${m.emoji}</span>
                    <span class="text-[10px] leading-tight font-bold whitespace-nowrap">${m.short}</span>
                  </button>
                `).join('')}
              </div>
              <textarea id="mind-note-input" rows="3" placeholder="오늘 있었던 일을 짧게 적어 볼까요?"
                        class="w-full p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"></textarea>
              <button onclick="app.submitMindJournal()" class="w-full py-3.5 rounded-2xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-extrabold shadow-sm transition">
                저장하기 (+70 XP)
              </button>
            </div>

            <div class="bg-white rounded-3xl sm:rounded-[2rem] p-5 sm:p-6 shadow-sm space-y-3.5">
              <h3 class="text-base font-extrabold text-slate-800">🗓️ 최근 기록</h3>
              <div class="space-y-2.5 max-h-52 overflow-y-auto pr-1">
                ${st.mindChecks.map(m => `
                  <div class="p-3.5 rounded-2xl bg-slate-50 text-sm">
                    <div class="flex items-center justify-between text-xs font-bold text-slate-400 mb-1 gap-2">
                      <span>${m.date}</span>
                      <span class="text-violet-700 truncate">${m.emoji} ${escapeHtml(m.label)}</span>
                    </div>
                    ${m.note ? `<p class="text-slate-700 text-xs sm:text-sm">${escapeHtml(m.note)}</p>` : ''}
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 5. 정광조 박사 교육·상담 센터
  // =========================================================================
  function renderDoctor() {
    const st = STORE.get();
    const doc = DATA.DOCTOR_PROFILE;
    const concerns = [
      '기초 해독 · 받침 읽기',
      '교과 어휘 · 독해력',
      '발표 · 정서 자신감',
      '가정 복습 지도법',
      '학교 · 특수학급 연계',
      '중학교 진학 준비'
    ];

    return `
      <div class="space-y-8 sm:space-y-12 fade-up">
        <!-- 전문가 프로필 히어로 -->
        <section class="doctor-hero-bg rounded-3xl sm:rounded-[2.25rem] p-5 sm:p-10 lg:p-12 text-white shadow-xl">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-9 items-center">
            <div class="lg:col-span-8 space-y-4 sm:space-y-5 min-w-0">
              <div class="flex flex-wrap gap-2">
                <span class="px-3.5 py-1.5 rounded-full bg-amber-400 text-slate-950 text-xs sm:text-sm font-extrabold">
                  서울대학교 특수교육학 박사
                </span>
                <span class="px-3.5 py-1.5 rounded-full bg-white/15 text-emerald-200 text-xs sm:text-sm font-bold">
                  현직 청담고등학교 특수학급 교사
                </span>
              </div>

              <div>
                <h1 class="text-2xl sm:text-4xl font-extrabold tracking-tight">${doc.name} 교육·상담 센터</h1>
                <p class="text-sm sm:text-base text-amber-200 font-semibold mt-1">${doc.role}</p>
              </div>

              <blockquote class="p-4 sm:p-6 rounded-2xl bg-white/10 border-l-4 border-amber-400 text-xs sm:text-base text-slate-100 leading-relaxed">
                ${doc.quote}
              </blockquote>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                ${doc.credentials.map(c => `
                  <div class="flex items-start gap-2 text-xs sm:text-sm text-slate-200">
                    <span class="text-amber-400 shrink-0">✦</span>
                    <span>${c}</span>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="lg:col-span-4 bg-white/10 backdrop-blur-md border border-white/15 rounded-3xl p-5 sm:p-6 space-y-4 sm:space-y-5">
              <div class="grid grid-cols-2 gap-2.5 sm:gap-3 text-center">
                <div class="p-3.5 sm:p-4 rounded-2xl bg-slate-950/40">
                  <div class="font-display text-xl sm:text-2xl font-extrabold text-amber-300">61종</div>
                  <div class="text-[11px] sm:text-xs text-slate-300 mt-1">다국어 학습지</div>
                </div>
                <div class="p-3.5 sm:p-4 rounded-2xl bg-slate-950/40">
                  <div class="font-display text-xl sm:text-2xl font-extrabold text-emerald-300">16편</div>
                  <div class="text-[11px] sm:text-xs text-slate-300 mt-1">4개국어 영상</div>
                </div>
                <div class="p-3.5 sm:p-4 rounded-2xl bg-slate-950/40">
                  <div class="font-display text-xl sm:text-2xl font-extrabold text-sky-300">1:1</div>
                  <div class="text-[11px] sm:text-xs text-slate-300 mt-1">상담 · 개인 교습</div>
                </div>
                <div class="p-3.5 sm:p-4 rounded-2xl bg-slate-950/40">
                  <div class="font-display text-xl sm:text-2xl font-extrabold text-violet-300">2028</div>
                  <div class="text-[11px] sm:text-xs text-slate-300 mt-1">전문 센터 확장</div>
                </div>
              </div>
              <a href="#booking-section" class="block w-full text-center py-3.5 sm:py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm shadow-lg transition">
                상담 · 교습 사전 신청하기 ↓
              </a>
            </div>
          </div>
        </section>

        <!-- 3대 핵심 프로그램 -->
        <section class="space-y-5">
          <h2 class="text-xl sm:text-3xl font-extrabold text-slate-900">전문 교육 · 상담 프로그램</h2>
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            ${DATA.SERVICES.map(sv => {
              const selected = ui.selectedServiceId === sv.id;
              return `
                <div class="quest-card bg-white rounded-3xl sm:rounded-[2rem] p-5 sm:p-7 border-2 ${selected ? 'border-amber-400 shadow-md' : 'border-transparent shadow-sm'} flex flex-col justify-between gap-5">
                  <div class="space-y-3.5">
                    <div class="flex items-center justify-between">
                      <span class="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-slate-100 text-2xl sm:text-3xl flex items-center justify-center">${sv.icon}</span>
                      <span class="px-3 py-1 rounded-full bg-amber-50 text-amber-900 text-xs font-extrabold">${sv.badge}</span>
                    </div>
                    <div>
                      <h3 class="text-lg sm:text-xl font-extrabold text-slate-900">${sv.title}</h3>
                      <p class="text-xs sm:text-sm font-bold text-teal-700 mt-1">${sv.target}</p>
                      <p class="text-xs text-slate-500 mt-0.5">${sv.duration}</p>
                    </div>
                    <ul class="space-y-2 pt-3 border-t border-slate-100">
                      ${sv.highlights.map(h => `
                        <li class="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                          <span class="text-emerald-600 font-extrabold shrink-0">✓</span>
                          <span>${h}</span>
                        </li>
                      `).join('')}
                    </ul>
                  </div>
                  <button onclick="app.selectServiceForBooking('${sv.id}')"
                          class="w-full py-3.5 rounded-2xl font-extrabold text-sm transition ${selected ? 'bg-slate-900 text-amber-300' : 'bg-teal-600 hover:bg-teal-700 text-white'}">
                    ${selected ? '✓ 신청 폼 선택됨' : '사전 신청하기 →'}
                  </button>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <!-- 사전 신청 폼 -->
        <section id="booking-section" class="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 items-start">
          <div class="lg:col-span-7 bg-white rounded-3xl sm:rounded-[2rem] p-5 sm:p-9 shadow-sm space-y-5 sm:space-y-6">
            <div>
              <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900">📅 상담 · 개인 교습 사전 신청</h2>
              <p class="text-xs sm:text-sm text-slate-500 mt-1">모아루트 학습·마음 리포트가 사전 분석 자료로 함께 연결됩니다.</p>
            </div>

            <form onsubmit="app.submitBooking(event)" class="space-y-4 sm:space-y-5">
              <div>
                <label class="block text-sm font-bold text-slate-700 mb-1.5">희망 프로그램</label>
                <select id="bk-service" class="w-full px-4 py-3 rounded-2xl border border-slate-300 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-teal-500">
                  ${DATA.SERVICES.map(sv => `<option value="${sv.title}" ${sv.id === ui.selectedServiceId ? 'selected' : ''}>${sv.icon} ${sv.title}</option>`).join('')}
                </select>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                <div>
                  <label class="block text-sm font-bold text-slate-700 mb-1.5">신청자 성함</label>
                  <input id="bk-parent" required type="text" placeholder="예: 김OO (민수 어머니)"
                         class="w-full px-4 py-3 rounded-2xl border border-slate-300 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-teal-500" />
                </div>
                <div>
                  <label class="block text-sm font-bold text-slate-700 mb-1.5">학생 학년</label>
                  <select id="bk-grade" class="w-full px-4 py-3 rounded-2xl border border-slate-300 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-teal-500">
                    <option>초등 4학년</option>
                    <option selected>초등 5학년</option>
                    <option>초등 6학년</option>
                    <option>중학생</option>
                  </select>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                <div>
                  <label class="block text-sm font-bold text-slate-700 mb-1.5">가정 사용 언어</label>
                  <select id="bk-lang" class="w-full px-4 py-3 rounded-2xl border border-slate-300 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-teal-500">
                    <option>베트남어 (Tiếng Việt)</option>
                    <option>중국어 (中文)</option>
                    <option>러시아어 (Русский)</option>
                    <option>미얀마어 (မြန်မာ)</option>
                    <option>크메르어 (ខ្មែរ)</option>
                    <option>영어 (English)</option>
                    <option>한국어</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-bold text-slate-700 mb-1.5">진행 방식</label>
                  <select id="bk-mode" class="w-full px-4 py-3 rounded-2xl border border-slate-300 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-teal-500">
                    <option>화상 상담 / 코칭 (Zoom)</option>
                    <option>대면 상담 (서울)</option>
                    <option>전화 사전 안내</option>
                  </select>
                </div>
              </div>

              <div>
                <label class="block text-sm font-bold text-slate-700 mb-1.5">고민 영역</label>
                <div class="flex flex-wrap gap-2">
                  ${concerns.map(c => {
                    const on = ui.selectedConcerns.includes(c);
                    return `
                      <button type="button" onclick="app.toggleConcern('${c}')"
                              class="px-3 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${on ? 'bg-slate-900 text-amber-300' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
                        ${on ? '✓ ' : '+ '}${c}
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>

              <button type="submit" class="w-full py-4 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-sm sm:text-base shadow-lg transition">
                사전 신청 접수하기
              </button>
            </form>
          </div>

          <div class="lg:col-span-5 space-y-5">
            ${ui.lastCreatedBooking ? `
              <div class="bg-emerald-900 text-white rounded-3xl sm:rounded-[2rem] p-6 shadow-xl space-y-3 fade-up">
                <span class="px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-extrabold">접수 완료</span>
                <h3 class="text-lg sm:text-xl font-extrabold">${escapeHtml(ui.lastCreatedBooking.serviceTitle)}</h3>
                <div class="text-xs sm:text-sm text-emerald-100 space-y-1.5 bg-black/20 p-4 rounded-2xl">
                  <div>신청자: ${escapeHtml(ui.lastCreatedBooking.parentName)}</div>
                  <div>언어: ${escapeHtml(ui.lastCreatedBooking.homeLang)}</div>
                  <div>방식: ${escapeHtml(ui.lastCreatedBooking.mode)}</div>
                </div>
              </div>
            ` : ''}

            <div class="bg-white rounded-3xl sm:rounded-[2rem] p-5 sm:p-7 shadow-sm space-y-4">
              <div class="flex items-center justify-between">
                <h3 class="text-base font-extrabold text-slate-900">📋 최근 신청 (${st.bookings.length}건)</h3>
                <button onclick="app.navigate('teacher')" class="text-xs font-bold text-teal-700 hover:underline">전체 보기 →</button>
              </div>
              <div class="space-y-3">
                ${st.bookings.slice(0, 3).map(b => `
                  <div class="p-4 rounded-2xl bg-slate-50 text-sm space-y-1">
                    <div class="flex items-center justify-between text-xs">
                      <span class="font-display font-bold text-slate-400">${b.id}</span>
                      <span class="text-emerald-700 font-extrabold">${b.status}</span>
                    </div>
                    <div class="font-extrabold text-slate-900">${escapeHtml(b.serviceTitle)}</div>
                    <div class="text-xs text-slate-600">${escapeHtml(b.parentName)} · ${escapeHtml(b.homeLang)}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </section>

        <!-- 2년 성장 로드맵 -->
        <section class="bg-white rounded-3xl sm:rounded-[2rem] p-5 sm:p-9 shadow-sm space-y-5 sm:space-y-6">
          <div>
            <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900">2026–2028 성장 로드맵</h2>
            <p class="text-xs sm:text-sm text-slate-500 mt-1">공부방 현장 실증에서 정광조 박사 전문 교육·상담 센터로 이어지는 3단계 계획입니다.</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            ${DATA.ROADMAP.map(rm => {
              const badgeCls = rm.color === 'emerald'
                ? 'bg-emerald-100 text-emerald-800'
                : rm.color === 'amber'
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-indigo-100 text-indigo-800';
              return `
                <div class="rounded-2xl sm:rounded-3xl p-5 sm:p-6 bg-slate-50 space-y-3.5">
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-display text-xs font-extrabold text-slate-500">${rm.phase}</span>
                    <span class="px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-extrabold whitespace-nowrap ${badgeCls}">${rm.status}</span>
                  </div>
                  <h3 class="text-base sm:text-lg font-extrabold text-slate-900">${rm.title}</h3>
                  <ul class="space-y-2">
                    ${rm.items.map(it => `
                      <li class="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <span class="text-teal-600 font-bold shrink-0">•</span>
                        <span>${it}</span>
                      </li>
                    `).join('')}
                  </ul>
                </div>
              `;
            }).join('')}
          </div>
        </section>
      </div>
    `;
  }

  // =========================================================================
  // 6. 교사 · 상담가 리포트 (모바일 전용 카드 리스트 + 데스크톱 테이블)
  // =========================================================================
  function renderTeacher() {
    const st = STORE.get();
    const lv = STORE.getLevelInfo();
    const studentLangObj = DATA.LANGUAGES.find(l => l.code === st.studentLang) || DATA.LANGUAGES[1];
    const latestMood = st.mindChecks[0];

    const liveRow = {
      name: `${st.studentName} ★`,
      origin: `${studentLangObj.flag} ${studentLangObj.label}`,
      level: lv.level,
      xp: lv.xp,
      videosDone: st.completedVideos.length,
      sheetsDone: st.completedSheets.length,
      latestMood: latestMood ? `${latestMood.emoji} ${latestMood.label}` : '기록 대기',
      moodTone: latestMood && (latestMood.moodId === 'anxious' || latestMood.moodId === 'heavy') ? 'watch' : 'positive',
      doctorNote: '현재 시연 중인 학생의 실시간 데이터'
    };

    const allStudents = [liveRow, ...DATA.DEMO_COHORT];
    const watchCount = allStudents.filter(s => s.moodTone === 'watch').length;

    return `
      <div class="space-y-6 sm:space-y-8 fade-up">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h1 class="text-xl sm:text-3xl font-extrabold text-slate-900">📊 교사 · 상담 리포트</h1>
          <button onclick="app.exportCohortCSV()" class="w-full sm:w-auto px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold shadow-sm transition">
            📥 엑셀(CSV) 다운로드
          </button>
        </div>

        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          <div class="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-sm">
            <div class="text-xs sm:text-sm font-bold text-slate-400">참여 학생</div>
            <div class="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1.5">${allStudents.length}<span class="text-sm font-bold text-slate-400 ml-1">명</span></div>
          </div>
          <div class="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-sm">
            <div class="text-xs sm:text-sm font-bold text-slate-400">주간 복습률</div>
            <div class="font-display text-3xl sm:text-4xl font-extrabold text-teal-700 mt-1.5">86<span class="text-sm font-bold text-teal-400 ml-0.5">%</span></div>
          </div>
          <div class="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-sm">
            <div class="text-xs sm:text-sm font-bold text-slate-400">마음 케어 관심</div>
            <div class="font-display text-3xl sm:text-4xl font-extrabold text-amber-600 mt-1.5">${watchCount}<span class="text-sm font-bold text-amber-400 ml-1">명</span></div>
          </div>
          <div class="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-sm">
            <div class="text-xs sm:text-sm font-bold text-slate-400">상담 · 교습 신청</div>
            <div class="font-display text-3xl sm:text-4xl font-extrabold text-indigo-700 mt-1.5">${st.bookings.length}<span class="text-sm font-bold text-indigo-400 ml-1">건</span></div>
          </div>
        </div>

        <!-- 모바일 전용 학생 카드 리스트 (테이블 깨짐 완벽 방지) -->
        <div class="md:hidden space-y-3">
          <h2 class="text-base font-extrabold text-slate-900 px-1">👥 학생별 학습 · 마음 현황</h2>
          ${allStudents.map((s, idx) => `
            <div class="bg-white rounded-3xl p-4 shadow-sm border ${idx === 0 ? 'border-teal-300 bg-teal-50/30' : 'border-slate-100'} space-y-3">
              <div class="flex items-center justify-between gap-2">
                <div>
                  <div class="text-base font-extrabold text-slate-900">${escapeHtml(s.name)}</div>
                  <div class="text-xs font-semibold text-slate-500">${s.origin}</div>
                </div>
                <span class="font-display px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 text-xs font-extrabold">LV.${s.level}</span>
              </div>
              <div class="flex flex-wrap items-center gap-2 text-xs">
                <span class="px-2.5 py-1 rounded-full bg-slate-100 font-bold text-slate-700">🎬 ${s.videosDone} · 📄 ${s.sheetsDone}</span>
                <span class="px-2.5 py-1 rounded-full font-bold ${s.moodTone === 'watch' ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-emerald-800'}">${escapeHtml(s.latestMood)}</span>
              </div>
              <p class="text-xs text-slate-600 bg-slate-50 rounded-xl p-3 leading-relaxed">🎓 ${escapeHtml(s.doctorNote)}</p>
            </div>
          `).join('')}
        </div>

        <!-- 태블릿·PC용 테이블 -->
        <div class="hidden md:block bg-white rounded-[2rem] shadow-sm overflow-hidden">
          <div class="px-6 py-5 border-b border-slate-100">
            <h2 class="text-lg font-extrabold text-slate-900">👥 학생별 학습 · 마음 현황</h2>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm">
              <thead class="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
                <tr>
                  <th class="p-4">학생</th>
                  <th class="p-4">언어</th>
                  <th class="p-4 text-center">레벨</th>
                  <th class="p-4 text-center">복습 현황</th>
                  <th class="p-4">최근 마음</th>
                  <th class="p-4">정광조 박사 코멘트</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${allStudents.map((s, idx) => `
                  <tr class="${idx === 0 ? 'bg-teal-50/40' : 'hover:bg-slate-50'}">
                    <td class="p-4 font-extrabold text-slate-900 whitespace-nowrap">${escapeHtml(s.name)}</td>
                    <td class="p-4 text-slate-600 font-semibold whitespace-nowrap">${s.origin}</td>
                    <td class="p-4 text-center whitespace-nowrap">
                      <span class="font-display px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 text-xs font-extrabold">LV.${s.level}</span>
                    </td>
                    <td class="p-4 text-center whitespace-nowrap font-bold text-slate-700">🎬 ${s.videosDone} · 📄 ${s.sheetsDone}</td>
                    <td class="p-4 whitespace-nowrap">
                      <span class="px-3 py-1 rounded-full text-xs font-bold ${s.moodTone === 'watch' ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-emerald-800'}">
                        ${escapeHtml(s.latestMood)}
                      </span>
                    </td>
                    <td class="p-4 text-slate-600">${escapeHtml(s.doctorNote)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 7. 모아 & 모아루트 플랫폼 소개 페이지
  // =========================================================================
  function renderAbout() {
    const moaItems = [
      {
        icon: '🌱',
        title: '초록 새싹 두 잎',
        desc: '작은 씨앗이 천천히, 그러나 단단하게 자라나는 느린학습자의 성장 가능성을 상징해요.'
      },
      {
        icon: '🥽',
        title: '탐험 고글',
        desc: '헷갈리는 받침과 연음법칙도 재미있게 발견하도록 도와주는 고학년 전용 탐험 아이템이에요.'
      },
      {
        icon: '🧭',
        title: '황금 나침반',
        desc: '남과 비교하지 않고 “나만의 속도와 방향”을 지켜 주는 모아루트의 핵심 심볼이에요.'
      },
      {
        icon: '🎒',
        title: '탐험 가방',
        desc: '공부방과 집에서 모은 한글 단어, 배지, 소중한 마음 기록을 차곡차곡 담아 둬요.'
      }
    ];

    const platformValues = [
      {
        icon: '🏠',
        bg: 'bg-emerald-50',
        title: '공부방 → 가정 복습 연결',
        desc: '공부방에서 배운 한글을 집에서도 하루 15분, 4단계 미션으로 부담 없이 복습해요.'
      },
      {
        icon: '🌐',
        bg: 'bg-sky-50',
        title: '이주 배경 다국어 배려',
        desc: '7개 언어 화면 안내, 4개국어 영상 16편, 5개 언어권 수준별 학습지 61종을 지원해요.'
      },
      {
        icon: '🎮',
        bg: 'bg-amber-50',
        title: '초등 고학년 눈높이 몰입감',
        desc: '유치하지 않은 탐험·퀘스트·쇼츠형 UI와 직관적인 아이콘 중심으로 흥미를 지켜 줘요.'
      },
      {
        icon: '🎓',
        bg: 'bg-violet-50',
        title: '한글 · 마음 · 전문가 상담 통합',
        desc: '정광조 박사(서울대학교 특수교육학 박사 · 현직 청담고 특수학급 교사)의 부모 상담과 1:1 교습까지 이어져요.'
      }
    ];

    const journeySteps = [
      { step: '01', icon: '🎬', title: '영상 복습', sub: '4개국어 본편·쇼츠', action: "app.navigate('video')" },
      { step: '02', icon: '🎮', title: '한글 게임', sub: '소리·타자 퀘스트', action: "app.goStudy('game')" },
      { step: '03', icon: '📄', title: '맞춤 학습지', sub: '수준별 61종 PDF', action: "app.goStudy('sheets')" },
      { step: '04', icon: '💛', title: '마음 탐험', sub: '감정·인지 체크', action: "app.navigate('mind')" },
      { step: '05', icon: '🎓', title: '전문 상담', sub: '부모 상담·1:1 교습', action: "app.navigate('doctor')" }
    ];

    return `
      <div class="space-y-8 sm:space-y-12 fade-up">
        <!-- 1. 브랜드 히어로 -->
        <section class="hero-adventure-bg rounded-3xl sm:rounded-[2.25rem] p-6 sm:p-11 text-white shadow-xl overflow-hidden">
          <div class="relative z-10 flex flex-col md:flex-row items-center gap-6 sm:gap-9 text-center md:text-left">
            <div class="w-24 h-24 sm:w-32 sm:h-32 rounded-3xl bg-white/15 p-2.5 backdrop-blur-sm border border-amber-300/40 shadow-2xl shrink-0">
              <img src="./assets/moa-info-icon.svg" alt="모아루트 공식 아이콘" class="w-full h-full rounded-2xl" />
            </div>

            <div class="space-y-3 sm:space-y-4">
              <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-extrabold">
                <span>MOA ROUTE</span>
                <span>·</span>
                <span>캐릭터 & 플랫폼 소개</span>
              </div>
              <h1 class="text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                느려도 괜찮아,<br />
                <span class="text-amber-300">나만의 속도</span>로 여는 한글 루트
              </h1>
              <p class="text-sm sm:text-base text-teal-100/90 max-w-2xl leading-relaxed">
                <strong>모아루트(MOA ROUTE)</strong>는 이주 배경 초등 고학년 느린학습자가 한글과 마음을 함께 키우는 탐험형 복습 플랫폼입니다.
              </p>
            </div>
          </div>

          <!-- 이름의 의미 3칩 -->
          <div class="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mt-7 sm:mt-9">
            <div class="rounded-2xl bg-slate-950/25 border border-white/15 p-4 sm:p-5">
              <div class="font-display text-amber-300 text-sm font-extrabold">MOA · 모아</div>
              <p class="text-xs sm:text-sm text-teal-50 mt-1.5">한글 단어와 내 마음의 조각을 매일 차곡차곡 모아요.</p>
            </div>
            <div class="rounded-2xl bg-slate-950/25 border border-white/15 p-4 sm:p-5">
              <div class="font-display text-emerald-300 text-sm font-extrabold">ROUTE · 탐험 길</div>
              <p class="text-xs sm:text-sm text-teal-50 mt-1.5">남과 똑같은 속도가 아닌, 나만의 경로로 완주하는 퀘스트예요.</p>
            </div>
            <div class="rounded-2xl bg-slate-950/25 border border-white/15 p-4 sm:p-5">
              <div class="font-display text-sky-300 text-sm font-extrabold">ROOT · 뿌리</div>
              <p class="text-xs sm:text-sm text-teal-50 mt-1.5">이주 배경 아이들의 모국어 뿌리를 존중하며 한글 기초를 다져요.</p>
            </div>
          </div>
        </section>

        <!-- 2. 캐릭터 '탐험 대장 모아' 소개 -->
        <section class="bg-white rounded-3xl sm:rounded-[2.25rem] p-5 sm:p-10 shadow-sm space-y-6 sm:space-y-8">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span class="text-xs font-extrabold text-teal-700 bg-teal-50 px-3 py-1 rounded-full">CHARACTER STORY</span>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">탐험 대장 ‘모아(MOA)’를 소개해요!</h2>
            </div>
            <span class="text-xs sm:text-sm font-bold text-slate-400">초등 4~6학년 맞춤형 Lv.2 디자인</span>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-9 items-center">
            <!-- 좌측 춤추는 모아 카드 -->
            <div class="lg:col-span-5 flex flex-col items-center text-center gap-4">
              <div class="w-56 h-56 sm:w-72 sm:h-72 rounded-[2.25rem] bg-gradient-to-br from-teal-50 to-amber-50 p-3 border-4 border-amber-300/70 shadow-xl overflow-hidden">
                <img src="./assets/moa-dance.gif" alt="춤추는 탐험 대장 모아" class="w-full h-full object-cover rounded-[1.75rem]" />
              </div>
              <div class="bg-amber-50 border border-amber-200/80 rounded-2xl px-5 py-3.5 max-w-sm">
                <p class="text-sm font-extrabold text-amber-950">
                  “틀려도 괜찮아! 나만의 속도로 한 걸음씩 가면 멋진 길이 열려!”
                </p>
              </div>
            </div>

            <!-- 우측 모아 아이템 & 성격 4카드 -->
            <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              ${moaItems.map(it => `
                <div class="rounded-3xl p-5 sm:p-6 bg-slate-50 border border-slate-100 space-y-2.5">
                  <div class="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-2xl">${it.icon}</div>
                  <h3 class="text-base sm:text-lg font-extrabold text-slate-900">${it.title}</h3>
                  <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${it.desc}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- 3. 모아루트 플랫폼 4대 핵심 가치 -->
        <section class="space-y-5">
          <div>
            <span class="text-xs font-extrabold text-amber-800 bg-amber-100 px-3 py-1 rounded-full">ABOUT PLATFORM</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">모아루트는 이렇게 달라요</h2>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            ${platformValues.map(v => `
              <div class="quest-card bg-white rounded-3xl p-6 sm:p-7 shadow-sm flex items-start gap-4 sm:gap-5">
                <div class="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl ${v.bg} flex items-center justify-center text-3xl shrink-0">
                  ${v.icon}
                </div>
                <div class="space-y-1.5 min-w-0">
                  <h3 class="text-lg sm:text-xl font-extrabold text-slate-900">${v.title}</h3>
                  <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${v.desc}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- 4. 한눈에 보는 5단계 여정 (클릭해서 바로 이동) -->
        <section class="bg-white rounded-3xl sm:rounded-[2.25rem] p-6 sm:p-9 shadow-sm space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900">🗺️ 모아루트 5단계 성장 여정</h2>
            <span class="text-xs sm:text-sm font-bold text-teal-700">카드를 누르면 바로 체험할 수 있어요</span>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            ${journeySteps.map(s => `
              <button onclick="${s.action}" class="quest-card text-center rounded-3xl p-4 sm:p-5 bg-slate-50 hover:bg-teal-50 border-2 border-transparent hover:border-teal-300 flex flex-col items-center gap-2.5">
                <span class="font-display text-[11px] font-extrabold text-teal-700">STEP ${s.step}</span>
                <span class="text-3xl sm:text-4xl">${s.icon}</span>
                <div>
                  <div class="text-sm sm:text-base font-extrabold text-slate-900">${s.title}</div>
                  <div class="text-[11px] sm:text-xs font-semibold text-slate-500 mt-0.5">${s.sub}</div>
                </div>
              </button>
            `).join('')}
          </div>

          <div class="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button onclick="app.navigate('home')" class="w-full sm:w-auto px-8 py-4 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-sm sm:text-base shadow-md transition">
              🏠 탐험 본부로 돌아가기
            </button>
            <button onclick="app.navigate('doctor')" class="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-amber-300 font-extrabold text-sm sm:text-base shadow-md transition">
              🎓 정광조 박사 센터 보기 →
            </button>
          </div>
        </section>
      </div>
    `;
  }

  function render() {
    renderChrome();
    const main = document.getElementById('app-main');
    if (!main) return;
    const tab = STORE.get().activeTab || 'home';
    if (tab === 'home') main.innerHTML = renderHome();
    else if (tab === 'video') main.innerHTML = renderVideo();
    else if (tab === 'study') main.innerHTML = renderStudy();
    else if (tab === 'mind') main.innerHTML = renderMind();
    else if (tab === 'doctor') main.innerHTML = renderDoctor();
    else if (tab === 'teacher') main.innerHTML = renderTeacher();
    else if (tab === 'about') main.innerHTML = renderAbout();
  }

  // 액션 핸들러
  function navigate(tab) {
    STORE.update({ activeTab: tab });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setUiLang(lang) {
    const patch = { uiLang: lang };
    if (['vi', 'zh', 'ru', 'en'].includes(lang)) patch.videoLang = lang;
    if (['vi', 'zh', 'my', 'km', 'ko'].includes(lang)) ui.sheetFilterLang = lang;
    STORE.update(patch);
    const lObj = DATA.LANGUAGES.find(l => l.code === lang);
    showToast(`🌐 ${lObj ? lObj.native : lang}`, '', 'navy');
  }

  function setVideoLang(lang) {
    STORE.update({ videoLang: lang });
  }

  function selectVideo(id) {
    ui.selectedVideoId = id;
    render();
  }

  function completeVideo(videoId, xp) {
    const res = STORE.markVideoDone(videoId, xp);
    if (res.alreadyDone) {
      showToast('🎬 이미 완료한 영상이에요!', '', 'navy');
    } else if (res.leveledUp) {
      showToast(`🎉 레벨 업! LV.${res.newLevel}!`, `+${xp} XP 획득!`, 'amber');
    } else {
      showToast(`✨ 영상 완료! +${xp} XP`, '', 'emerald');
    }
  }

  function goStudy(sub) {
    ui.studySubTab = sub;
    STORE.update({ activeTab: 'study' });
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setSheetFilter(type, value) {
    if (type === 'lang') ui.sheetFilterLang = value;
    if (type === 'area') ui.sheetFilterArea = value;
    if (type === 'level') ui.sheetFilterLevel = value;
    render();
  }

  function setSheetSearch(val) {
    ui.sheetSearch = val;
    render();
    const input = document.getElementById('sheet-search-input');
    if (input) {
      input.focus();
      input.setSelectionRange(val.length, val.length);
    }
  }

  function openPdfModal(sheetId) {
    const sheet = DATA.WORKSHEETS.find(w => w.id === sheetId);
    if (!sheet) return;
    ui.currentPdfSheetId = sheetId;
    const encoded = encodeURI(sheet.path);
    document.getElementById('pdf-modal-badge').textContent = `${sheet.folder} · ${sheet.level}수준`;
    document.getElementById('pdf-modal-title').textContent = sheet.title;
    document.getElementById('pdf-modal-sub').textContent = `${sheet.topic} / ${sheet.area}`;
    document.getElementById('pdf-modal-open').href = encoded;
    document.getElementById('pdf-modal-frame').src = encoded;

    const done = STORE.get().completedSheets.includes(sheetId);
    document.getElementById('pdf-modal-done-btn').textContent = done ? '✅ 완료됨' : '✅ 완료 (+80 XP)';
    document.getElementById('pdf-modal').classList.remove('hidden');
  }

  function closePdfModal() {
    document.getElementById('pdf-modal').classList.add('hidden');
    document.getElementById('pdf-modal-frame').src = '';
  }

  function completeCurrentSheet() {
    if (!ui.currentPdfSheetId) return;
    toggleSheetDone(ui.currentPdfSheetId);
    closePdfModal();
  }

  function toggleSheetDone(sheetId) {
    const res = STORE.markSheetDone(sheetId, 80);
    if (res.alreadyDone) {
      showToast('📄 이미 완료한 학습지예요!', '', 'navy');
    } else if (res.leveledUp) {
      showToast(`🎉 레벨 업! LV.${res.newLevel}!`, '+80 XP 획득!', 'amber');
    } else {
      showToast('📄 학습지 완료! +80 XP', '', 'emerald');
    }
  }

  function toggleQuizHint() {
    ui.showQuizHint = !ui.showQuizHint;
    render();
  }

  function answerQuiz(idx) {
    if (ui.quizSelected !== null) return;
    ui.quizSelected = idx;
    const quiz = DATA.QUICK_QUIZZES[ui.quizIndex % DATA.QUICK_QUIZZES.length];
    if (idx === quiz.answer) {
      const res = STORE.markQuizDone(quiz.id, 35);
      if (!res.alreadyDone) {
        showToast(res.leveledUp ? `🎉 레벨 업! LV.${res.newLevel}!` : '⚡ 정답! +35 XP', '', res.leveledUp ? 'amber' : 'emerald');
      }
    }
    render();
  }

  function nextQuiz() {
    ui.quizIndex = (ui.quizIndex + 1) % DATA.QUICK_QUIZZES.length;
    ui.quizSelected = null;
    ui.showQuizHint = false;
    render();
  }

  function quickCheckMood(moodId) {
    const mood = DATA.QUICK_MOODS.find(m => m.id === moodId);
    if (!mood) return;
    STORE.addMindCheck({ moodId: mood.id, label: mood.label, emoji: mood.emoji, note: '' });
    showToast(`${mood.emoji} ${mood.short} (+70 XP)`, mood.feedback, 'emerald');
  }

  function selectMoodChip(moodId) {
    ui.selectedMoodId = moodId;
    render();
  }

  function submitMindJournal() {
    const mood = DATA.QUICK_MOODS.find(m => m.id === ui.selectedMoodId) || DATA.QUICK_MOODS[0];
    const input = document.getElementById('mind-note-input');
    const note = input ? input.value.trim() : '';
    STORE.addMindCheck({ moodId: mood.id, label: mood.label, emoji: mood.emoji, note });
    showToast('💛 마음 기록 저장! (+70 XP)', '', 'emerald');
  }

  function selectServiceForBooking(serviceId) {
    ui.selectedServiceId = serviceId;
    render();
    const target = document.getElementById('booking-section');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function toggleConcern(label) {
    if (ui.selectedConcerns.includes(label)) {
      ui.selectedConcerns = ui.selectedConcerns.filter(c => c !== label);
    } else {
      ui.selectedConcerns = [...ui.selectedConcerns, label];
    }
    render();
  }

  function submitBooking(e) {
    e.preventDefault();
    const serviceTitle = document.getElementById('bk-service').value;
    const parentName = document.getElementById('bk-parent').value.trim();
    const studentGrade = document.getElementById('bk-grade').value;
    const homeLang = document.getElementById('bk-lang').value;
    const mode = document.getElementById('bk-mode').value;
    const concern = ui.selectedConcerns.length ? ui.selectedConcerns.join(', ') : '종합 상담';

    ui.lastCreatedBooking = STORE.addBooking({ serviceTitle, parentName, studentGrade, homeLang, mode, concern });
    showToast('📅 사전 신청이 접수되었습니다!', '', 'amber');
    render();
  }

  function openProfileModal() {
    const st = STORE.get();
    const lv = STORE.getLevelInfo();
    document.getElementById('profile-modal-level').textContent = `LV.${lv.level} · ${lv.title}`;
    document.getElementById('profile-modal-xp').textContent = `${lv.xp} XP`;
    document.getElementById('profile-name-input').value = st.studentName;
    document.getElementById('profile-lang-input').value = st.studentLang;
    document.getElementById('profile-modal').classList.remove('hidden');
  }

  function closeProfileModal() {
    document.getElementById('profile-modal').classList.add('hidden');
  }

  function saveProfileModal() {
    const name = document.getElementById('profile-name-input').value.trim() || '민수 (초5)';
    const lang = document.getElementById('profile-lang-input').value;
    const patch = { studentName: name, studentLang: lang };
    if (['vi', 'zh', 'ru', 'en'].includes(lang)) patch.videoLang = lang;
    STORE.update(patch);
    closeProfileModal();
    showToast('🎒 저장 완료!', `${name} 탐험가로 바뀌었어요.`, 'emerald');
  }

  function resetDemoData() {
    STORE.resetDemo();
    ui.lastCreatedBooking = null;
    closeProfileModal();
    showToast('🔄 초기화 완료', '', 'navy');
  }

  function exportCohortCSV() {
    const st = STORE.get();
    const lv = STORE.getLevelInfo();
    const rows = [
      ['학생명', '언어', '레벨', 'XP', '영상', '학습지', '최근마음', '코멘트'],
      [st.studentName, st.studentLang, `LV.${lv.level}`, lv.xp, st.completedVideos.length, st.completedSheets.length, st.mindChecks[0] ? st.mindChecks[0].label : '-', '실시간 시연'],
      ...DATA.DEMO_COHORT.map(s => [s.name, s.origin, `LV.${s.level}`, s.xp, s.videosDone, s.sheetsDone, s.latestMood, s.doctorNote])
    ];
    const csv = '\uFEFF' + rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `모아루트_리포트_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('📥 엑셀(CSV) 다운로드 완료', '', 'emerald');
  }

  STORE.subscribe(() => render());
  window.addEventListener('DOMContentLoaded', () => render());

  return {
    navigate,
    setUiLang,
    setVideoLang,
    selectVideo,
    completeVideo,
    goStudy,
    setSheetFilter,
    setSheetSearch,
    openPdfModal,
    closePdfModal,
    completeCurrentSheet,
    toggleSheetDone,
    toggleQuizHint,
    answerQuiz,
    nextQuiz,
    toggleSpeechRate,
    speakKorean,
    quickCheckMood,
    selectMoodChip,
    submitMindJournal,
    selectServiceForBooking,
    toggleConcern,
    submitBooking,
    openProfileModal,
    closeProfileModal,
    saveProfileModal,
    resetDemoData,
    exportCohortCSV
  };
})();
