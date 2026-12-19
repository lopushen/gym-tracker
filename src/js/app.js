(() => {
  const STORAGE_KEY = "gym_tracker_v2";

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      console.warn("Failed to read localStorage", e);
    }
    return {
      activeProfileId: "default_user",
      activeTab: "day1",
      profiles: JSON.parse(JSON.stringify(window.DEFAULT_PROGRAMS)),
      logs: {},
      lastWeights: {}
    };
  }

  let state = loadState();
  let timerInterval = null;
  let timerRemaining = 0;

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function getActiveProfile() {
    if (!state.profiles[state.activeProfileId]) {
      state.activeProfileId = Object.keys(state.profiles)[0];
    }
    return state.profiles[state.activeProfileId];
  }

  function getWeightKey(exId, setIdx) {
    return `${state.activeProfileId}__${exId}__${setIdx}`;
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function beep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = 880;
      osc.connect(ctx.destination);
      osc.start();
      setTimeout(() => osc.stop(), 220);
    } catch (_) {}
  }

  function startTimer(seconds) {
    if (!seconds || seconds <= 0) return;
    clearInterval(timerInterval);
    timerRemaining = seconds;
    updateTimerUI();
    timerInterval = setInterval(() => {
      timerRemaining -= 1;
      if (timerRemaining <= 0) {
        clearInterval(timerInterval);
        timerInterval = null;
        timerRemaining = 0;
        beep();
      }
      updateTimerUI();
    }, 1000);
  }

  function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    timerRemaining = 0;
    updateTimerUI();
  }

  function updateTimerUI() {
    const el = document.getElementById("timerDisplay");
    if (el) el.textContent = formatTime(timerRemaining);
  }

  function renderProfileSelect() {
    const sel = document.getElementById("profileSelect");
    sel.innerHTML = "";
    Object.entries(state.profiles).forEach(([id, prof]) => {
      const opt = document.createElement("option");
      opt.value = id;
      opt.textContent = prof.name;
      if (id === state.activeProfileId) opt.selected = true;
      sel.appendChild(opt);
    });
  }

  function renderTabs() {
    const tabsEl = document.getElementById("tabsBar");
    const prof = getActiveProfile();
    tabsEl.innerHTML = "";

    prof.days.forEach((day) => {
      const btn = document.createElement("button");
      btn.className = "tab-btn" + (state.activeTab === day.id ? " active" : "");
      btn.textContent = day.label;
      btn.onclick = () => {
        state.activeTab = day.id;
        saveState();
        render();
      };
      tabsEl.appendChild(btn);
    });

    const profBtn = document.createElement("button");
    profBtn.className = "tab-btn" + (state.activeTab === "profiles" ? " active" : "");
    profBtn.textContent = "Профили";
    profBtn.onclick = () => {
      state.activeTab = "profiles";
      saveState();
      render();
    };
    tabsEl.appendChild(profBtn);
  }

  function renderDay(day) {
    const container = document.getElementById("mainContent");
    container.innerHTML = "";

    const summary = document.createElement("div");
    summary.className = "day-summary";
    summary.innerHTML = `<h2>${day.title}</h2><p>${day.desc}</p>`;
    container.appendChild(summary);

    day.exercises.forEach((ex) => {
      const card = document.createElement("div");
      card.className = "exercise-card";

      const header = document.createElement("div");
      header.className = "ex-header";
      header.innerHTML = `
        <div>
          <div class="ex-title">${ex.name}</div>
          <div class="ex-machine">${ex.machine}</div>
        </div>
      `;
      card.appendChild(header);

      const meta = document.createElement("div");
      meta.className = "ex-meta";
      meta.innerHTML = `
        <span class="badge">${ex.sets} × ${ex.reps}</span>
        ${ex.rest > 0 ? `<span class="badge">Отдых: ${ex.rest} сек</span>` : ""}
      `;
      card.appendChild(meta);

      const toggleBtn = document.createElement("button");
      toggleBtn.className = "details-toggle";
      toggleBtn.textContent = "▾ Настройка и видео техники";
      const detailsBox = document.createElement("div");
      detailsBox.className = "details-box";
      detailsBox.innerHTML = `
        <p>${ex.tip}</p>
        <a class="yt-btn" href="${ex.videoUrl}" target="_blank" rel="noopener noreferrer">
          ▶ YouTube: ${ex.videoTitle}
        </a>
      `;
      toggleBtn.onclick = () => detailsBox.classList.toggle("open");
      card.appendChild(toggleBtn);
      card.appendChild(detailsBox);

      const setsList = document.createElement("div");
      setsList.className = "sets-list";

      for (let i = 0; i < ex.sets; i++) {
        const key = getWeightKey(ex.id, i);
        const current = state.logs[key] || { weight: "", reps: "", done: false };
        const last = state.lastWeights[key];

        const row = document.createElement("div");
        row.className = "set-row";

        const num = document.createElement("div");
        num.className = "set-num";
        num.textContent = `#${i + 1}`;

        const wInput = document.createElement("input");
        wInput.className = "set-input";
        wInput.type = "text";
        wInput.inputMode = "decimal";
        wInput.placeholder = last && last.weight ? `кг (${last.weight})` : "кг";
        wInput.value = current.weight || "";
        wInput.oninput = (e) => {
          state.logs[key] = { ...(state.logs[key] || {}), weight: e.target.value };
          saveState();
        };

        const rInput = document.createElement("input");
        rInput.className = "set-input";
        rInput.type = "text";
        rInput.inputMode = "numeric";
        rInput.placeholder = last && last.reps ? `повт (${last.reps})` : "повт";
        rInput.value = current.reps || "";
        rInput.oninput = (e) => {
          state.logs[key] = { ...(state.logs[key] || {}), reps: e.target.value };
          saveState();
        };

        const checkBtn = document.createElement("button");
        checkBtn.className = "set-check" + (current.done ? " done" : "");
        checkBtn.textContent = current.done ? "✓" : "○";
        checkBtn.onclick = () => {
          const nextDone = !(state.logs[key] && state.logs[key].done);
          state.logs[key] = {
            ...(state.logs[key] || {}),
            weight: wInput.value,
            reps: rInput.value,
            done: nextDone
          };
          saveState();
          checkBtn.className = "set-check" + (nextDone ? " done" : "");
          checkBtn.textContent = nextDone ? "✓" : "○";
          if (nextDone && ex.rest > 0) startTimer(ex.rest);
        };

        row.appendChild(num);
        row.appendChild(wInput);
        row.appendChild(rInput);
        row.appendChild(checkBtn);
        setsList.appendChild(row);
      }

      card.appendChild(setsList);
      container.appendChild(card);
    });

    const finishBtn = document.createElement("button");
    finishBtn.className = "finish-btn";
    finishBtn.textContent = "Завершить тренировку и сохранить веса";
    finishBtn.onclick = () => {
      day.exercises.forEach((ex) => {
        for (let i = 0; i < ex.sets; i++) {
          const key = getWeightKey(ex.id, i);
          const entry = state.logs[key];
          if (entry && (entry.weight || entry.reps)) {
            state.lastWeights[key] = { weight: entry.weight, reps: entry.reps };
          }
          if (state.logs[key]) state.logs[key].done = false;
        }
      });
      saveState();
      stopTimer();
      alert("Тренировка сохранена! Веса записаны как подсказки на следующую неделю.");
      render();
    };
    container.appendChild(finishBtn);
  }

  function renderProfiles() {
    const container = document.getElementById("mainContent");
    container.innerHTML = "";

    const createCard = document.createElement("div");
    createCard.className = "panel-card";
    createCard.innerHTML = `
      <h3>Добавить новый профиль</h3>
      <input id="newProfileName" class="text-input" placeholder="Например: Жена / Друг (3 дня)" />
      <div class="btn-row">
        <button id="addProfileBtn" class="action-btn">Скопировать текущую программу</button>
      </div>
    `;
    container.appendChild(createCard);

    createCard.querySelector("#addProfileBtn").onclick = () => {
      const name = createCard.querySelector("#newProfileName").value.trim();
      if (!name) return alert("Введите имя профиля");
      const newId = "prof_" + Date.now();
      const base = getActiveProfile();
      state.profiles[newId] = {
        ...JSON.parse(JSON.stringify(base)),
        name
      };
      state.activeProfileId = newId;
      state.activeTab = state.profiles[newId].days[0].id;
      saveState();
      render();
    };

    const backupCard = document.createElement("div");
    backupCard.className = "panel-card";
    backupCard.innerHTML = `
      <h3>Резервная копия (JSON)</h3>
      <p style="font-size:0.82rem;color:#94a3b8;">
        Переносите веса, историю и профили между компьютером и телефоном.
      </p>
      <div class="btn-row">
        <button id="exportBtn" class="action-btn secondary">Экспорт JSON</button>
        <label class="action-btn secondary" style="display:inline-block;">
          Импорт JSON
          <input id="importFile" type="file" accept="application/json" style="display:none;" />
        </label>
      </div>
    `;
    container.appendChild(backupCard);

    backupCard.querySelector("#exportBtn").onclick = () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "gym-tracker-backup.json";
      a.click();
      URL.revokeObjectURL(url);
    };

    backupCard.querySelector("#importFile").onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (parsed && parsed.profiles) {
            state = parsed;
            saveState();
            render();
            alert("Данные успешно импортированы!");
          }
        } catch {
          alert("Ошибка чтения JSON-файла.");
        }
      };
      reader.readAsText(file);
    };
  }

  function render() {
    const prof = getActiveProfile();
    document.getElementById("profileMeta").textContent = prof.meta || "";
    renderProfileSelect();
    renderTabs();

    if (state.activeTab === "profiles") {
      renderProfiles();
    } else {
      const day = prof.days.find((d) => d.id === state.activeTab) || prof.days[0];
      renderDay(day);
    }
  }

  document.getElementById("profileSelect").onchange = (e) => {
    state.activeProfileId = e.target.value;
    state.activeTab = getActiveProfile().days[0].id;
    saveState();
    render();
  };

  document.getElementById("timer60").onclick = () => startTimer(60);
  document.getElementById("timer90").onclick = () => startTimer(90);
  document.getElementById("timerStop").onclick = () => stopTimer();

  render();
})();
