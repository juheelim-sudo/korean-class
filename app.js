(() => {
  const STORAGE_KEY = 'korean_class_site_v1';

  const DEFAULT_DATA = {
    activeUnitId: 'u1',
    units: [
      {
        id: 'u1',
        badge: '1단원',
        title: '문학의 향기',
        goal: '시와 소설에 담긴 비유와 상징을 이해하고 자신의 삶과 연결 지어 감상하기',
        quiz: {
          platform: 'Kahoot!',
          title: '1단원 시의 비유와 운율 핵심 퀴즈',
          url: '',
        },
        materials: [
          {
            id: 'm1',
            type: '학습지',
            title: '시의 비유법(직유·은유·의인) 정리 활동지',
            desc: '수업 시간에 배운 비유법의 개념과 예시를 빈칸에 채워 보세요.',
            url: '',
            fileName: '',
            fileData: '',
            date: '2026-12-01',
          },
          {
            id: 'm2',
            type: 'PPT',
            title: '1단원 도입 수업 슬라이드',
            desc: '현대시 감상 방법과 시적 화자 찾기 핵심 정리',
            url: '',
            fileName: '',
            fileData: '',
            date: '2026-12-01',
          },
        ],
      },
      {
        id: 'u2',
        badge: '2단원',
        title: '세상을 여는 글',
        goal: '설명 방법과 논증 방식을 파악하며 글을 비판적으로 읽고 쓰기',
        quiz: {
          platform: 'Quizizz',
          title: '2단원 설명 방법 & 주장과 근거 퀴즈',
          url: '',
        },
        materials: [
          {
            id: 'm3',
            type: '링크',
            title: '설명하는 글 읽기 참고 기사 모음',
            desc: '정의, 예시, 비교·대조가 잘 드러난 짧은 기사 읽기 자료입니다.',
            url: 'https://www.korean.go.kr/',
            fileName: '',
            fileData: '',
            date: '2026-12-01',
          },
        ],
      },
      {
        id: 'u3',
        badge: '3단원',
        title: '올바른 우리말',
        goal: '품사의 특성과 한글 맞춤법 원리를 익혀 바르고 고운 말 사용하기',
        quiz: {
          platform: 'ZEP Quiz',
          title: '3단원 헷갈리는 맞춤법 탈출 퀴즈',
          url: '',
        },
        materials: [
          {
            id: 'm4',
            type: '학습지',
            title: '자주 틀리는 한글 맞춤법 20선',
            desc: '안/않, 되/돼, 로서/로써 구별 연습 문제지',
            url: '',
            fileName: '',
            fileData: '',
            date: '2026-12-01',
          },
        ],
      },
      {
        id: 'u4',
        badge: '4단원',
        title: '함께하는 소통',
        goal: '상대방의 입장을 공감하며 듣고 근거를 들어 설득력 있게 말하기',
        quiz: {
          platform: '구글 폼',
          title: '4단원 공감적 듣기와 토의 확인 평가',
          url: '',
        },
        materials: [],
      },
    ],
    posts: [
      {
        id: 'p1',
        author: '10104 김하늘',
        unitId: 'u1',
        title: '내가 좋아하는 시 속 비유 표현',
        content: '윤동주 시인의 <서시>에서 "별을 노래하는 마음으로"라는 구절이 희망을 별에 비유한 것 같아 인상 깊었어요!',
        url: '',
        image: '',
        color: 'yellow',
        likes: 4,
        comments: [{ author: '10112 박지우', text: '나도 그 구절 진짜 좋아해!' }],
        date: '12/01',
      },
      {
        id: 'p2',
        author: '10209 이서연',
        unitId: 'u3',
        title: '헷갈리는 맞춤법 카드뉴스 공유해요',
        content: '"며칠"과 "몇 일"이 헷갈렸는데 무조건 "며칠"만 맞다는 걸 정리해 봤어요. 국립국어원 어문 규범 링크도 같이 올려요.',
        url: 'https://kornorms.korean.go.kr/',
        image: '',
        color: 'mint',
        likes: 6,
        comments: [],
        date: '12/02',
      },
      {
        id: 'p3',
        author: '10315 최도윤',
        unitId: 'u2',
        title: '비교와 대조가 잘 쓰인 기사 요약',
        content: '종이책과 전자책의 장단점을 비교·대조 방식으로 설명한 글을 읽고 표로 정리해 보았습니다.',
        url: '',
        image: '',
        color: 'pink',
        likes: 3,
        comments: [],
        date: '12/02',
      },
    ],
  };

  const MINI_QUIZ_QUESTIONS = [
    {
      q: '다음 중 한글 맞춤법 표기가 올바른 것은 무엇일까요?',
      options: ['오늘은 몇 일인가요?', '금새 비가 그쳤어요.', '내일 뵈요!', '설거지를 깨끗이 했어요.'],
      answer: 3,
      explain: '"설거지"와 "깨끗이"가 올바른 표기입니다. (며칠 / 금세 / 봬요가 맞아요!)',
    },
    {
      q: '"내 마음은 호수요, 그대 노 저어 오오."에 주로 쓰인 비유법은?',
      options: ['직유법', '은유법', '의인법', '과장법'],
      answer: 1,
      explain: '"A는 B다"의 형태로 대상을 빗대어 표현하는 은유법이 사용되었습니다.',
    },
    {
      q: '다음 중 체언(명사, 대명사, 수사)을 꾸며 주는 품사는 무엇인가요?',
      options: ['관형사', '부사', '조사', '감탄사'],
      answer: 0,
      explain: '관형사는 체언 앞에서 체언을 꾸며 주는 역할을 합니다. (예: "새" 옷, "헌" 책)',
    },
    {
      q: '"가는 말이 고와야 오는 말이 곱다"와 가장 관련 깊은 단원은?',
      options: ['맞춤법의 원리', '배려하고 공감하는 소통', '설명하는 글 쓰기', '품사의 분류'],
      answer: 1,
      explain: '상대방을 배려하며 고운 말을 사용할 때 원활한 소통이 이루어진다는 뜻입니다.',
    },
  ];

  // State
  let data = loadData();
  let teacherMode = false;
  let boardFilter = 'all';
  let selectedPostColor = 'yellow';

  // DOM
  const teacherToggleBtn = document.getElementById('teacherToggleBtn');
  const teacherStatus = document.getElementById('teacherStatus');
  const unitTabsEl = document.getElementById('unitTabs');
  const activeUnitBadge = document.getElementById('activeUnitBadge');
  const activeUnitTitle = document.getElementById('activeUnitTitle');
  const activeUnitGoal = document.getElementById('activeUnitGoal');
  const unitQuizLaunchBtn = document.getElementById('unitQuizLaunchBtn');
  const editUnitQuizBtn = document.getElementById('editUnitQuizBtn');
  const heroQuickQuizBtn = document.getElementById('heroQuickQuizBtn');
  const materialCount = document.getElementById('materialCount');
  const materialsGrid = document.getElementById('materialsGrid');
  const quizGrid = document.getElementById('quizGrid');
  const boardFilters = document.getElementById('boardFilters');
  const padletBoard = document.getElementById('padletBoard');

  // Forms & Modals
  const unitModal = document.getElementById('unitModal');
  const unitForm = document.getElementById('unitForm');
  const materialModal = document.getElementById('materialModal');
  const materialForm = document.getElementById('materialForm');
  const quizLinkModal = document.getElementById('quizLinkModal');
  const quizLinkForm = document.getElementById('quizLinkForm');
  const postModal = document.getElementById('postModal');
  const postForm = document.getElementById('postForm');
  const postUnitInput = document.getElementById('postUnitInput');
  const miniQuizModal = document.getElementById('miniQuizModal');
  const miniQuizBody = document.getElementById('miniQuizBody');

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.units) && parsed.units.length > 0) {
          return parsed;
        }
      }
    } catch {
      // ignore storage error
    }
    return structuredClone(DEFAULT_DATA);
  }

  function saveData() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      alert('저장 공간이 부족합니다. 첨부 파일 크기를 줄이거나 오래된 자료를 정리해 주세요.');
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getActiveUnit() {
    return data.units.find((u) => u.id === data.activeUnitId) || data.units[0];
  }

  function openModal(modalEl) {
    modalEl.classList.add('open');
    modalEl.setAttribute('aria-hidden', 'false');
  }

  function closeModal(modalEl) {
    modalEl.classList.remove('open');
    modalEl.setAttribute('aria-hidden', 'true');
  }

  function launchUnitQuiz(unit) {
    if (!unit) return;
    if (unit.quiz && unit.quiz.url && unit.quiz.url.trim()) {
      window.open(unit.quiz.url.trim(), '_blank', 'noopener,noreferrer');
    } else {
      openMiniQuiz(`${unit.badge} ${unit.title} - 연습 퀴즈`);
    }
  }

  function renderTeacherVisibility() {
    teacherStatus.textContent = teacherMode ? 'ON' : 'OFF';
    teacherToggleBtn.classList.toggle('btn-primary', teacherMode);
    teacherToggleBtn.classList.toggle('btn-outline', !teacherMode);
    document.querySelectorAll('.teacher-only').forEach((el) => {
      el.classList.toggle('hidden', !teacherMode);
    });
  }

  function renderUnitTabs() {
    unitTabsEl.innerHTML = '';
    data.units.forEach((unit) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `unit-tab ${unit.id === data.activeUnitId ? 'active' : ''}`;
      btn.textContent = `${unit.badge}. ${unit.title}`;
      btn.addEventListener('click', () => {
        data.activeUnitId = unit.id;
        saveData();
        renderAll();
      });
      unitTabsEl.appendChild(btn);
    });
  }

  function renderActiveUnit() {
    const unit = getActiveUnit();
    if (!unit) return;

    activeUnitBadge.textContent = unit.badge;
    activeUnitTitle.textContent = unit.title;
    activeUnitGoal.textContent = unit.goal;

    const quizLabel = unit.quiz?.url
      ? `🎯 ${unit.quiz.platform} 퀴즈 바로가기`
      : `⚡ ${unit.badge} 미니 퀴즈 풀기`;
    unitQuizLaunchBtn.textContent = quizLabel;
    heroQuickQuizBtn.textContent = `🎯 ${unit.badge} 퀴즈 바로 풀기`;

    materialCount.textContent = unit.materials.length;
    materialsGrid.innerHTML = '';

    if (unit.materials.length === 0) {
      materialsGrid.innerHTML = `<div class="empty-state">아직 등록된 수업 자료가 없습니다. 선생님 모드에서 자료를 올려 보세요!</div>`;
      return;
    }

    const typeEmoji = { 학습지: '📄', PPT: '📊', 영상: '🎬', 링크: '🔗' };

    unit.materials.forEach((mat) => {
      const card = document.createElement('article');
      card.className = 'material-card';

      let actionHtml = '';
      if (mat.url) {
        actionHtml += `<a class="btn btn-soft btn-sm" href="${escapeHtml(mat.url)}" target="_blank" rel="noopener noreferrer">열기 ↗</a>`;
      }
      if (mat.fileData) {
        actionHtml += `<a class="btn btn-soft btn-sm" href="${mat.fileData}" download="${escapeHtml(mat.fileName || '수업자료')}">다운로드 ⬇</a>`;
      }
      if (!mat.url && !mat.fileData) {
        actionHtml += `<span class="mat-date">안내 자료</span>`;
      }
      if (teacherMode) {
        actionHtml += `<button class="btn btn-outline btn-sm delete-mat-btn" data-id="${mat.id}" type="button">삭제</button>`;
      }

      card.innerHTML = `
        <div>
          <span class="mat-type">${typeEmoji[mat.type] || '📁'} ${escapeHtml(mat.type)}</span>
          <h5 class="mat-title">${escapeHtml(mat.title)}</h5>
          <p class="mat-desc">${escapeHtml(mat.desc || '첨부된 수업 자료입니다.')}</p>
        </div>
        <div class="mat-footer">
          <span class="mat-date">${escapeHtml(mat.date)}</span>
          <div class="mat-actions">${actionHtml}</div>
        </div>
      `;

      materialsGrid.appendChild(card);
    });

    materialsGrid.querySelectorAll('.delete-mat-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        unit.materials = unit.materials.filter((m) => m.id !== btn.dataset.id);
        saveData();
        renderActiveUnit();
      });
    });
  }

  function renderQuizGrid() {
    quizGrid.innerHTML = '';
    data.units.forEach((unit) => {
      const card = document.createElement('article');
      card.className = 'quiz-card';
      const hasExternal = Boolean(unit.quiz?.url && unit.quiz.url.trim());
      card.innerHTML = `
        <div>
          <span class="quiz-platform">${escapeHtml(unit.quiz?.platform || '미니 퀴즈')}</span>
          <h3>${escapeHtml(unit.quiz?.title || `${unit.badge} 확인 퀴즈`)}</h3>
          <p class="quiz-unit-label">${escapeHtml(unit.badge)} · ${escapeHtml(unit.title)}</p>
        </div>
        <div class="mat-actions">
          <button class="btn btn-accent btn-sm launch-quiz-btn" type="button">
            ${hasExternal ? '사이트로 이동 ↗' : '미니 퀴즈 풀기 ⚡'}
          </button>
          ${
            teacherMode
              ? `<button class="btn btn-outline btn-sm config-quiz-btn" type="button">링크 설정</button>`
              : ''
          }
        </div>
      `;
      card.querySelector('.launch-quiz-btn').addEventListener('click', () => launchUnitQuiz(unit));
      const cfgBtn = card.querySelector('.config-quiz-btn');
      if (cfgBtn) {
        cfgBtn.addEventListener('click', () => openQuizLinkModal(unit));
      }
      quizGrid.appendChild(card);
    });
  }

  function renderBoardFilters() {
    boardFilters.innerHTML = '';
    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = `filter-chip ${boardFilter === 'all' ? 'active' : ''}`;
    allBtn.textContent = '전체 보기';
    allBtn.addEventListener('click', () => {
      boardFilter = 'all';
      renderBoardFilters();
      renderPadletBoard();
    });
    boardFilters.appendChild(allBtn);

    data.units.forEach((u) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = `filter-chip ${boardFilter === u.id ? 'active' : ''}`;
      chip.textContent = u.badge;
      chip.addEventListener('click', () => {
        boardFilter = u.id;
        renderBoardFilters();
        renderPadletBoard();
      });
      boardFilters.appendChild(chip);
    });

    // Also sync post modal unit select
    postUnitInput.innerHTML = '';
    data.units.forEach((u) => {
      const opt = document.createElement('option');
      opt.value = u.id;
      opt.textContent = `${u.badge}. ${u.title}`;
      postUnitInput.appendChild(opt);
    });
    postUnitInput.value = data.activeUnitId;
  }

  function renderPadletBoard() {
    padletBoard.innerHTML = '';
    const visiblePosts =
      boardFilter === 'all'
        ? data.posts
        : data.posts.filter((p) => p.unitId === boardFilter);

    if (visiblePosts.length === 0) {
      padletBoard.innerHTML = `<div class="empty-state">아직 올라온 학생 자료가 없어요. 첫 번째 자료를 공유해 보세요! 📌</div>`;
      return;
    }

    visiblePosts.forEach((post) => {
      const unitObj = data.units.find((u) => u.id === post.unitId);
      const unitLabel = unitObj ? unitObj.badge : '공통';
      const card = document.createElement('article');
      card.className = `padlet-card color-${post.color || 'yellow'}`;

      const commentsHtml = (post.comments || [])
        .map((c) => `<div><strong>${escapeHtml(c.author)}</strong>: ${escapeHtml(c.text)}</div>`)
        .join('');

      card.innerHTML = `
        <div class="post-meta">
          <span class="post-unit-tag">${escapeHtml(unitLabel)}</span>
          <span>${escapeHtml(post.author)} · ${escapeHtml(post.date)}</span>
        </div>
        <h4 class="post-title">${escapeHtml(post.title)}</h4>
        <p class="post-content">${escapeHtml(post.content)}</p>
        ${post.image ? `<img class="post-image" src="${post.image}" alt="학생 첨부 이미지" />` : ''}
        ${
          post.url
            ? `<a class="post-link" href="${escapeHtml(post.url)}" target="_blank" rel="noopener noreferrer">🔗 참고 링크 열기</a>`
            : ''
        }
        <div class="post-actions">
          <button class="like-btn" type="button">❤️ ${post.likes || 0}</button>
          ${
            teacherMode
              ? `<button class="btn-link delete-post-btn" type="button">삭제</button>`
              : ''
          }
        </div>
        <div class="post-comments">
          ${commentsHtml || '<span style="color:#8a847e">첫 댓글을 남겨 보세요 💬</span>'}
          <form class="comment-form">
            <input type="text" placeholder="응원 댓글 달기..." required />
            <button type="submit">등록</button>
          </form>
        </div>
      `;

      card.querySelector('.like-btn').addEventListener('click', () => {
        post.likes = (post.likes || 0) + 1;
        saveData();
        renderPadletBoard();
      });

      const delBtn = card.querySelector('.delete-post-btn');
      if (delBtn) {
        delBtn.addEventListener('click', () => {
          data.posts = data.posts.filter((p) => p.id !== post.id);
          saveData();
          renderPadletBoard();
        });
      }

      card.querySelector('.comment-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const input = e.target.querySelector('input');
        const text = input.value.trim();
        if (!text) return;
        post.comments = post.comments || [];
        post.comments.push({ author: '우리 반 친구', text });
        saveData();
        renderPadletBoard();
      });

      padletBoard.appendChild(card);
    });
  }

  function openQuizLinkModal(unit) {
    document.getElementById('editQuizUnitId').value = unit.id;
    document.getElementById('editQuizPlatform').value = unit.quiz?.platform || 'Kahoot!';
    document.getElementById('editQuizTitle').value = unit.quiz?.title || '';
    document.getElementById('editQuizUrl').value = unit.quiz?.url || '';
    openModal(quizLinkModal);
  }

  function openMiniQuiz(titleText = '⚡ 우리 반 미니 국어 퀴즈') {
    document.getElementById('miniQuizHeader').textContent = titleText;
    let idx = 0;
    let score = 0;

    function renderQuestion() {
      if (idx >= MINI_QUIZ_QUESTIONS.length) {
        miniQuizBody.innerHTML = `
          <div style="text-align:center; padding: 12px 0;">
            <div style="font-size:2.4rem;">🎉</div>
            <h3>퀴즈 완료!</h3>
            <p style="margin:8px 0 16px;">총 ${MINI_QUIZ_QUESTIONS.length}문제 중 <strong>${score}문제</strong>를 맞혔어요!</p>
            <button id="retryMiniQuizBtn" class="btn btn-primary" type="button">다시 풀어보기</button>
          </div>
        `;
        document.getElementById('retryMiniQuizBtn').addEventListener('click', () => {
          idx = 0;
          score = 0;
          renderQuestion();
        });
        return;
      }

      const item = MINI_QUIZ_QUESTIONS[idx];
      miniQuizBody.innerHTML = `
        <div class="quiz-unit-label">문제 ${idx + 1} / ${MINI_QUIZ_QUESTIONS.length}</div>
        <div class="quiz-question">${escapeHtml(item.q)}</div>
        <div class="quiz-options">
          ${item.options
            .map((opt, i) => `<button class="quiz-opt-btn" data-idx="${i}" type="button">${i + 1}. ${escapeHtml(opt)}</button>`)
            .join('')}
        </div>
        <div id="quizFeedback" class="helper-text"></div>
      `;

      const buttons = miniQuizBody.querySelectorAll('.quiz-opt-btn');
      const feedback = document.getElementById('quizFeedback');
      let answered = false;

      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          if (answered) return;
          answered = true;
          const picked = Number(btn.dataset.idx);
          if (picked === item.answer) {
            btn.classList.add('correct');
            score++;
            feedback.innerHTML = `⭕ 정답입니다! ${escapeHtml(item.explain)}`;
          } else {
            btn.classList.add('wrong');
            buttons[item.answer].classList.add('correct');
            feedback.innerHTML = `❌ 아쉬워요! ${escapeHtml(item.explain)}`;
          }
          const nextBtn = document.createElement('button');
          nextBtn.type = 'button';
          nextBtn.className = 'btn btn-primary btn-sm';
          nextBtn.style.marginTop = '8px';
          nextBtn.textContent = idx < MINI_QUIZ_QUESTIONS.length - 1 ? '다음 문제 →' : '결과 보기 🎯';
          nextBtn.addEventListener('click', () => {
            idx++;
            renderQuestion();
          });
          miniQuizBody.appendChild(nextBtn);
        });
      });
    }

    renderQuestion();
    openModal(miniQuizModal);
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      if (file.size > 2 * 1024 * 1024) {
        reject(new Error('파일 크기는 2MB 이하만 첨부할 수 있습니다. (큰 파일은 링크를 이용해 주세요!)'));
        return;
      }
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('파일을 읽는 중 오류가 발생했습니다.'));
      reader.readAsDataURL(file);
    });
  }

  function renderAll() {
    renderTeacherVisibility();
    renderUnitTabs();
    renderActiveUnit();
    renderQuizGrid();
    renderBoardFilters();
    renderPadletBoard();
  }

  // Event Listeners
  teacherToggleBtn.addEventListener('click', () => {
    teacherMode = !teacherMode;
    renderAll();
  });

  unitQuizLaunchBtn.addEventListener('click', () => launchUnitQuiz(getActiveUnit()));
  heroQuickQuizBtn.addEventListener('click', () => launchUnitQuiz(getActiveUnit()));
  document.getElementById('openMiniQuizBtn').addEventListener('click', () => openMiniQuiz());
  document.getElementById('addUnitBtn').addEventListener('click', () => openModal(unitModal));
  document.getElementById('openAddMaterialBtn').addEventListener('click', () => openModal(materialModal));
  editUnitQuizBtn.addEventListener('click', () => openQuizLinkModal(getActiveUnit()));
  document.getElementById('openAddPostBtn').addEventListener('click', () => openModal(postModal));

  document.querySelectorAll('.close-modal').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.close);
      if (target) closeModal(target);
    });
  });

  document.querySelectorAll('.modal').forEach((m) => {
    m.addEventListener('click', (e) => {
      if (e.target === m) closeModal(m);
    });
  });

  // Add Unit Submit
  unitForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const newUnit = {
      id: 'u_' + Date.now(),
      badge: document.getElementById('unitBadgeInput').value.trim(),
      title: document.getElementById('unitTitleInput').value.trim(),
      goal: document.getElementById('unitGoalInput').value.trim(),
      quiz: {
        platform: document.getElementById('unitQuizPlatformInput').value,
        title: `${document.getElementById('unitBadgeInput').value.trim()} 확인 퀴즈`,
        url: document.getElementById('unitQuizUrlInput').value.trim(),
      },
      materials: [],
    };
    data.units.push(newUnit);
    data.activeUnitId = newUnit.id;
    saveData();
    unitForm.reset();
    closeModal(unitModal);
    renderAll();
  });

  // Add Material Submit
  materialForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const unit = getActiveUnit();
    if (!unit) return;

    const fileInput = document.getElementById('matFileInput');
    let fileName = '';
    let fileData = '';
    if (fileInput.files && fileInput.files[0]) {
      try {
        fileName = fileInput.files[0].name;
        fileData = await readFileAsDataUrl(fileInput.files[0]);
      } catch (err) {
        alert(err.message);
        return;
      }
    }

    const today = new Date().toISOString().slice(0, 10);
    unit.materials.unshift({
      id: 'm_' + Date.now(),
      type: document.getElementById('matTypeInput').value,
      title: document.getElementById('matTitleInput').value.trim(),
      desc: document.getElementById('matDescInput').value.trim(),
      url: document.getElementById('matUrlInput').value.trim(),
      fileName,
      fileData,
      date: today,
    });
    saveData();
    materialForm.reset();
    closeModal(materialModal);
    renderActiveUnit();
  });

  // Edit Quiz Link Submit
  quizLinkForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const unitId = document.getElementById('editQuizUnitId').value;
    const unit = data.units.find((u) => u.id === unitId);
    if (!unit) return;

    unit.quiz = {
      platform: document.getElementById('editQuizPlatform').value,
      title: document.getElementById('editQuizTitle').value.trim(),
      url: document.getElementById('editQuizUrl').value.trim(),
    };
    saveData();
    closeModal(quizLinkModal);
    renderAll();
  });

  // Color Picker for Padlet Post
  document.getElementById('colorDots').addEventListener('click', (e) => {
    const dot = e.target.closest('.color-dot');
    if (!dot) return;
    document.querySelectorAll('.color-dot').forEach((d) => d.classList.remove('active'));
    dot.classList.add('active');
    selectedPostColor = dot.dataset.color;
  });

  // Add Padlet Post Submit
  postForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const imgInput = document.getElementById('postImageInput');
    let image = '';
    if (imgInput.files && imgInput.files[0]) {
      try {
        image = await readFileAsDataUrl(imgInput.files[0]);
      } catch (err) {
        alert(err.message);
        return;
      }
    }

    const now = new Date();
    const dateStr = `${String(now.getMonth() + 1).padStart(2, '0')}/${String(now.getDate()).padStart(2, '0')}`;
    data.posts.unshift({
      id: 'p_' + Date.now(),
      author: document.getElementById('postAuthorInput').value.trim(),
      unitId: postUnitInput.value,
      title: document.getElementById('postTitleInput').value.trim(),
      content: document.getElementById('postContentInput').value.trim(),
      url: document.getElementById('postUrlInput').value.trim(),
      image,
      color: selectedPostColor,
      likes: 0,
      comments: [],
      date: dateStr,
    });
    saveData();
    postForm.reset();
    closeModal(postModal);
    renderPadletBoard();
  });

  // Export / Import JSON
  document.getElementById('exportDataBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `국어수업_백업_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById('importDataInput').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || !Array.isArray(parsed.units)) throw new Error();
        data = parsed;
        saveData();
        renderAll();
        alert('수업 데이터를 성공적으로 불러왔습니다!');
      } catch {
        alert('올바른 백업 JSON 파일이 아닙니다.');
      }
    };
    reader.readAsText(file);
  });

  // Init
  renderAll();
})();
