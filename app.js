(() => {
  "use strict";

  const samplePlaces = [
    {
      id: 1,
      name: "Estação Central Inclusiva — Exemplo",
      city: "Brasília, Brasil",
      lat: -15.793889,
      lng: -47.882778,
      category: "transport",
      verified: "Comunidade",
      updated: "dados demonstrativos",
      features: {
        stepFree: true, elevator: true, accessibleToilet: true, tactile: true,
        braille: false, signLanguage: false, quiet: false, accessibleParking: true,
        guideDog: true, visualAlerts: true
      },
      notes: "Exemplo fictício para demonstrar filtros e detalhes de acessibilidade."
    },
    {
      id: 2,
      name: "Centro Cultural Acessível — Exemplo",
      city: "Londres, Reino Unido",
      lat: 51.5074,
      lng: -0.1278,
      category: "culture",
      verified: "Comunidade",
      updated: "dados demonstrativos",
      features: {
        stepFree: true, elevator: true, accessibleToilet: true, tactile: false,
        braille: true, signLanguage: true, quiet: true, accessibleParking: false,
        guideDog: true, visualAlerts: true
      },
      notes: "Exemplo fictício. Em produção, os dados devem ser verificados."
    },
    {
      id: 3,
      name: "Hospital Inclusivo — Exemplo",
      city: "Nova York, Estados Unidos",
      lat: 40.7128,
      lng: -74.0060,
      category: "health",
      verified: "Estabelecimento",
      updated: "dados demonstrativos",
      features: {
        stepFree: true, elevator: true, accessibleToilet: true, tactile: true,
        braille: true, signLanguage: true, quiet: false, accessibleParking: true,
        guideDog: true, visualAlerts: true
      },
      notes: "Marcador demonstrativo para testar a experiência."
    },
    {
      id: 4,
      name: "Universidade Inclusiva — Exemplo",
      city: "Tóquio, Japão",
      lat: 35.6762,
      lng: 139.6503,
      category: "education",
      verified: "Comunidade",
      updated: "dados demonstrativos",
      features: {
        stepFree: true, elevator: true, accessibleToilet: true, tactile: true,
        braille: true, signLanguage: false, quiet: true, accessibleParking: true,
        guideDog: true, visualAlerts: true
      },
      notes: "Exemplo fictício de instituição educacional acessível."
    },
    {
      id: 5,
      name: "Restaurante Tranquilo — Exemplo",
      city: "Lisboa, Portugal",
      lat: 38.7223,
      lng: -9.1393,
      category: "food",
      verified: "Comunidade",
      updated: "dados demonstrativos",
      features: {
        stepFree: true, elevator: false, accessibleToilet: true, tactile: false,
        braille: false, signLanguage: false, quiet: true, accessibleParking: false,
        guideDog: true, visualAlerts: false
      },
      notes: "Exemplo para mostrar filtro de ambiente tranquilo."
    },
    {
      id: 6,
      name: "Centro de Serviços — Exemplo",
      city: "Cidade do Cabo, África do Sul",
      lat: -33.9249,
      lng: 18.4241,
      category: "service",
      verified: "Comunidade",
      updated: "dados demonstrativos",
      features: {
        stepFree: true, elevator: true, accessibleToilet: true, tactile: false,
        braille: false, signLanguage: true, quiet: true, accessibleParking: true,
        guideDog: true, visualAlerts: true
      },
      notes: "Exemplo fictício para demonstração global do mapa."
    }
  ];

  const featureLabels = {
    stepFree: "♿ Entrada sem degraus",
    elevator: "🛗 Elevador",
    accessibleToilet: "🚻 Banheiro acessível",
    tactile: "🦯 Piso tátil",
    braille: "🔤 Braille",
    signLanguage: "🤟 Língua de sinais",
    quiet: "🔇 Ambiente tranquilo",
    accessibleParking: "🅿️ Vaga PCD",
    guideDog: "🐕‍🦺 Cão-guia",
    visualAlerts: "🔔 Alertas visuais"
  };

  const categoryNames = {
    transport: "Transporte",
    health: "Saúde",
    food: "Alimentação",
    education: "Educação",
    culture: "Cultura",
    service: "Serviços"
  };

  const savedContributions = JSON.parse(localStorage.getItem("acessomapaContributions") || "[]");
  const places = [...samplePlaces, ...savedContributions];

  const map = L.map("map", { zoomControl: true }).setView([15, 0], 2);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  const markersLayer = L.layerGroup().addTo(map);
  let selectedCategory = "all";
  let mapVisible = true;
  let voiceRecognition = null;
  let voiceEnabled = false;

  const el = (id) => document.getElementById(id);

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[char]));
  }

  function getActiveNeeds() {
    return [...document.querySelectorAll(".need-filter:checked")].map(input => input.value);
  }

  function matchesFilters(place) {
    const activeNeeds = getActiveNeeds();
    const categoryOk = selectedCategory === "all" || place.category === selectedCategory;
    const needsOk = activeNeeds.every(key => Boolean(place.features[key]));
    const query = el("searchInput").value.trim().toLowerCase();
    const text = `${place.name} ${place.city} ${categoryNames[place.category] || ""}`.toLowerCase();
    const searchOk = !query || text.includes(query);
    return categoryOk && needsOk && searchOk;
  }

  function visiblePlaces() {
    return places.filter(matchesFilters);
  }

  function renderPlaces({ fit = false } = {}) {
    const filtered = visiblePlaces();
    markersLayer.clearLayers();

    const list = el("placeList");
    list.innerHTML = "";

    filtered.forEach(place => {
      const marker = L.marker([place.lat, place.lng], {
        title: place.name,
        alt: `Marcador de ${place.name}, ${place.city}`
      });

      const yesCount = Object.values(place.features).filter(Boolean).length;
      marker.bindPopup(`
        <strong>${escapeHtml(place.name)}</strong><br>
        ${escapeHtml(place.city)}<br>
        ${yesCount} recursos de acessibilidade informados<br>
        <button class="popup-details" data-id="${place.id}" type="button">Ver detalhes</button>
      `);

      marker.on("popupopen", () => {
        setTimeout(() => {
          document.querySelectorAll(".popup-details").forEach(button => {
            button.addEventListener("click", () => selectPlace(Number(button.dataset.id)));
          });
        }, 0);
      });

      marker.addTo(markersLayer);

      const article = document.createElement("article");
      article.className = "place-card";
      const badges = Object.entries(place.features)
        .filter(([, value]) => value)
        .slice(0, 4)
        .map(([key]) => `<span class="badge">${featureLabels[key]}</span>`)
        .join("");

      article.innerHTML = `
        <h4>${escapeHtml(place.name)}</h4>
        <p>${escapeHtml(place.city)} · ${escapeHtml(categoryNames[place.category] || "Local")}</p>
        <div class="badges">${badges}</div>
        <button class="btn btn-outline place-select" data-id="${place.id}" type="button">
          Ver acessibilidade
        </button>
      `;
      list.appendChild(article);
    });

    list.querySelectorAll(".place-select").forEach(button => {
      button.addEventListener("click", () => selectPlace(Number(button.dataset.id)));
    });

    el("resultsSummary").textContent = `${filtered.length} lugares encontrados.`;

    if (!filtered.length) {
      list.innerHTML = `<p>Nenhum lugar corresponde aos filtros atuais.</p>`;
    } else if (fit) {
      const bounds = L.latLngBounds(filtered.map(p => [p.lat, p.lng]));
      map.fitBounds(bounds.pad(0.25), { maxZoom: 12 });
    }
  }

  function selectPlace(id) {
    const place = places.find(item => item.id === id);
    if (!place) return;

    const accessibility = Object.entries(featureLabels).map(([key, label]) => {
      const ok = Boolean(place.features[key]);
      return `
        <div class="access-item">
          <span>${label}</span>
          <strong aria-label="${ok ? "Disponível" : "Não informado ou indisponível"}">
            ${ok ? "✅ Sim" : "❌ Não"}
          </strong>
        </div>`;
    }).join("");

    el("selectedPlace").innerHTML = `
      <h3>${escapeHtml(place.name)}</h3>
      <p><strong>${escapeHtml(place.city)}</strong> · ${escapeHtml(categoryNames[place.category] || "Local")}</p>
      <p><strong>Status:</strong> ${escapeHtml(place.verified)} · ${escapeHtml(place.updated)}</p>
      <p>${escapeHtml(place.notes || "")}</p>
      <div class="access-grid">${accessibility}</div>
      <p><strong>Importante:</strong> confirme informações críticas diretamente com o local antes de uma viagem.</p>
    `;

    map.setView([place.lat, place.lng], 15);
    document.querySelector("#lugares").scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }

  function prefersReducedMotion() {
    return document.documentElement.classList.contains("a11y-reduce-motion") ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function speak(text) {
    if (!("speechSynthesis" in window)) {
      el("voiceStatus").textContent = "Leitura em voz alta não é suportada neste navegador.";
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "pt-BR";
    utterance.rate = 1;
    window.speechSynthesis.speak(utterance);
  }

  function pageText() {
    const main = document.querySelector("main").cloneNode(true);
    main.querySelectorAll("script, style, button, input, select, textarea").forEach(node => node.remove());
    return main.innerText.replace(/\s+/g, " ").trim().slice(0, 12000);
  }

  function stopSpeaking() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }

  function initVoiceCommands() {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      el("voiceStatus").textContent = "Comandos de voz não são suportados neste navegador.";
      return;
    }

    voiceRecognition = new Recognition();
    voiceRecognition.lang = "pt-BR";
    voiceRecognition.continuous = true;
    voiceRecognition.interimResults = false;

    voiceRecognition.onresult = event => {
      const command = event.results[event.results.length - 1][0].transcript.trim().toLowerCase();
      el("voiceStatus").textContent = `Comando ouvido: ${command}`;
      handleVoiceCommand(command);
    };

    voiceRecognition.onerror = event => {
      el("voiceStatus").textContent = `Erro no reconhecimento de voz: ${event.error}`;
      voiceEnabled = false;
      el("toggleVoice").textContent = "🎙️ Comandos de voz";
    };

    voiceRecognition.onend = () => {
      if (voiceEnabled) {
        try { voiceRecognition.start(); } catch (_) {}
      }
    };
  }

  function handleVoiceCommand(command) {
    const routes = [
      { words: ["início", "inicio"], target: "#inicio" },
      { words: ["mapa"], target: "#mapa" },
      { words: ["lugares", "recursos"], target: "#lugares" },
      { words: ["comunidade", "contato"], target: "#comunidade" },
      { words: ["ajuda", "inclusão", "inclusao"], target: "#ajuda" }
    ];

    const route = routes.find(item => item.words.some(word => command.includes(word)));
    if (route) {
      document.querySelector(route.target)?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
      return;
    }

    if (command.includes("ler página") || command.includes("ler pagina")) {
      speak(pageText());
    } else if (command.includes("parar leitura") || command.includes("parar voz") || command === "parar") {
      stopSpeaking();
    } else if (command.includes("aumentar fonte")) {
      applyPreferences({ ...loadPreferences(), fontSize: "130" });
    } else if (command.includes("alto contraste")) {
      applyPreferences({ ...loadPreferences(), contrast: "high" });
    } else if (command.includes("modo foco")) {
      applyPreferences({ ...loadPreferences(), focusMode: true });
    } else if (command.includes("rolar para baixo")) {
      window.scrollBy({ top: window.innerHeight * .75, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    } else if (command.includes("rolar para cima")) {
      window.scrollBy({ top: -window.innerHeight * .75, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    } else {
      el("voiceStatus").textContent = `Não reconheci uma ação para: ${command}`;
    }
  }

  const defaultPreferences = {
    fontSize: "100",
    contrast: "normal",
    colorMode: "normal",
    reduceMotion: false,
    focusMode: false,
    underlineLinks: false,
    largeTargets: false,
    autoRead: false
  };

  function loadPreferences() {
    try {
      return { ...defaultPreferences, ...JSON.parse(localStorage.getItem("acessomapaPreferences") || "{}") };
    } catch (_) {
      return { ...defaultPreferences };
    }
  }

  function applyPreferences(prefs) {
    const html = document.documentElement;
    html.style.fontSize = `${prefs.fontSize}%`;

    [
      "a11y-high-contrast", "a11y-dark", "a11y-reduce-motion",
      "a11y-focus-mode", "a11y-underline-links", "a11y-large-targets",
      "color-protanopia", "color-deuteranopia", "color-tritanopia", "color-grayscale"
    ].forEach(cls => html.classList.remove(cls));

    if (prefs.contrast === "high") html.classList.add("a11y-high-contrast");
    if (prefs.contrast === "dark") html.classList.add("a11y-dark");
    if (prefs.reduceMotion) html.classList.add("a11y-reduce-motion");
    if (prefs.focusMode) html.classList.add("a11y-focus-mode");
    if (prefs.underlineLinks) html.classList.add("a11y-underline-links");
    if (prefs.largeTargets) html.classList.add("a11y-large-targets");
    if (prefs.colorMode !== "normal") html.classList.add(`color-${prefs.colorMode}`);

    localStorage.setItem("acessomapaPreferences", JSON.stringify(prefs));
  }

  function fillDialog(prefs) {
    el("fontSizeSetting").value = prefs.fontSize;
    el("contrastSetting").value = prefs.contrast;
    el("colorSetting").value = prefs.colorMode;
    el("reduceMotionSetting").checked = prefs.reduceMotion;
    el("focusModeSetting").checked = prefs.focusMode;
    el("underlineLinksSetting").checked = prefs.underlineLinks;
    el("largeTargetsSetting").checked = prefs.largeTargets;
    el("autoReadSetting").checked = prefs.autoRead;
  }

  function dialogPreferences() {
    return {
      fontSize: el("fontSizeSetting").value,
      contrast: el("contrastSetting").value,
      colorMode: el("colorSetting").value,
      reduceMotion: el("reduceMotionSetting").checked,
      focusMode: el("focusModeSetting").checked,
      underlineLinks: el("underlineLinksSetting").checked,
      largeTargets: el("largeTargetsSetting").checked,
      autoRead: el("autoReadSetting").checked
    };
  }

  function applyProfile(profile) {
    const prefs = loadPreferences();
    const button = document.querySelector(`[data-profile="${profile}"]`);
    const pressed = button?.getAttribute("aria-pressed") === "true";
    if (button) button.setAttribute("aria-pressed", String(!pressed));

    if (profile === "vision") {
      prefs.fontSize = "130";
      prefs.contrast = "high";
      prefs.underlineLinks = true;
      prefs.largeTargets = true;
    }
    if (profile === "hearing") {
      prefs.reduceMotion = true;
      prefs.largeTargets = true;
    }
    if (profile === "mobility" || profile === "motor") {
      prefs.largeTargets = true;
      prefs.underlineLinks = true;
    }
    if (profile === "cognitive") {
      prefs.focusMode = true;
      prefs.reduceMotion = true;
      prefs.fontSize = "115";
    }
    if (profile === "color") {
      prefs.contrast = "high";
      prefs.underlineLinks = true;
    }

    applyPreferences(prefs);
    fillDialog(prefs);
  }

  document.querySelectorAll(".profile-button").forEach(button => {
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => applyProfile(button.dataset.profile));
  });

  document.querySelectorAll(".need-filter").forEach(input => {
    input.addEventListener("change", () => renderPlaces({ fit: true }));
  });

  document.querySelectorAll(".chip").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".chip").forEach(chip => chip.classList.remove("active"));
      button.classList.add("active");
      selectedCategory = button.dataset.category;
      renderPlaces({ fit: true });
    });
  });

  el("searchForm").addEventListener("submit", event => {
    event.preventDefault();
    renderPlaces({ fit: true });
    document.querySelector("#mapa").scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  });

  el("startReading").addEventListener("click", () => speak(pageText()));
  el("stopReading").addEventListener("click", stopSpeaking);

  el("toggleVoice").addEventListener("click", () => {
    if (!voiceRecognition) initVoiceCommands();
    if (!voiceRecognition) return;

    voiceEnabled = !voiceEnabled;
    if (voiceEnabled) {
      try { voiceRecognition.start(); } catch (_) {}
      el("toggleVoice").textContent = "🛑 Parar comandos de voz";
      el("voiceStatus").textContent = "Comandos de voz ativados.";
    } else {
      voiceRecognition.stop();
      el("toggleVoice").textContent = "🎙️ Comandos de voz";
      el("voiceStatus").textContent = "Comandos de voz desativados.";
    }
  });

  el("locateMe").addEventListener("click", () => {
    if (!navigator.geolocation) {
      el("voiceStatus").textContent = "Geolocalização não suportada neste navegador.";
      return;
    }
    el("voiceStatus").textContent = "Solicitando sua localização...";
    navigator.geolocation.getCurrentPosition(
      position => {
        const { latitude, longitude } = position.coords;
        map.setView([latitude, longitude], 14);
        L.circleMarker([latitude, longitude], {
          radius: 9,
          color: "#155eef",
          fillOpacity: .75
        }).addTo(map).bindPopup("Você está aproximadamente aqui.").openPopup();
        el("voiceStatus").textContent = "Localização aproximada encontrada.";
      },
      () => {
        el("voiceStatus").textContent = "Não foi possível acessar sua localização.";
      },
      { enableHighAccuracy: false, timeout: 10000 }
    );
  });

  el("toggleMapList").addEventListener("click", () => {
    mapVisible = !mapVisible;
    el("map").hidden = !mapVisible;
    el("toggleMapList").textContent = mapVisible ? "📋 Alternar mapa/lista" : "🗺️ Mostrar mapa";
    if (mapVisible) setTimeout(() => map.invalidateSize(), 0);
  });

  el("openA11y").addEventListener("click", () => {
    fillDialog(loadPreferences());
    el("a11yDialog").showModal();
  });

  el("saveA11y").addEventListener("click", () => {
    const prefs = dialogPreferences();
    applyPreferences(prefs);
    el("a11yDialog").close();
    if (prefs.autoRead) {
      speak("Preferências de acessibilidade salvas. A leitura automática será usada após interações futuras nesta página.");
    }
  });

  el("resetA11y").addEventListener("click", () => {
    applyPreferences(defaultPreferences);
    fillDialog(defaultPreferences);
  });

  el("reportForm").addEventListener("submit", event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const contribution = {
      id: Date.now(),
      name: form.get("placeName"),
      city: form.get("cityName"),
      lat: 0,
      lng: 0,
      category: "service",
      verified: "Contribuição local",
      updated: new Date().toLocaleDateString("pt-BR"),
      features: Object.fromEntries(Object.keys(featureLabels).map(key => [key, false])),
      notes: `${form.get("reportType")}. ${form.get("notes") || ""}`.trim(),
      unlocated: true
    };

    const featureMap = {
      "Sem degraus": "stepFree",
      "Elevador": "elevator",
      "Banheiro acessível": "accessibleToilet",
      "Piso tátil": "tactile",
      "Braille": "braille",
      "Atendimento em língua de sinais": "signLanguage",
      "Ambiente tranquilo": "quiet",
      "Vaga PCD": "accessibleParking"
    };

    form.getAll("features").forEach(label => {
      if (featureMap[label]) contribution.features[featureMap[label]] = true;
    });

    const existing = JSON.parse(localStorage.getItem("acessomapaContributions") || "[]");
    existing.push(contribution);
    localStorage.setItem("acessomapaContributions", JSON.stringify(existing));

    el("reportStatus").textContent =
      "Contribuição salva neste navegador. Como não há backend/geocodificação neste protótipo, ela não foi adicionada ao mapa mundial.";
    event.currentTarget.reset();
  });

  document.addEventListener("keydown", event => {
    if (event.altKey && event.key.toLowerCase() === "a") {
      event.preventDefault();
      fillDialog(loadPreferences());
      el("a11yDialog").showModal();
    }
    if (event.altKey && event.key.toLowerCase() === "l") {
      event.preventDefault();
      speak(pageText());
    }
    if (event.altKey && event.key.toLowerCase() === "p") {
      event.preventDefault();
      stopSpeaking();
    }
  });

  applyPreferences(loadPreferences());
  renderPlaces();

  // SVG filters inserted for color-vision modes.
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.style.position = "absolute";
  svg.style.width = "0";
  svg.style.height = "0";
  svg.innerHTML = `
    <filter id="protanopia"><feColorMatrix type="matrix" values="0.567 0.433 0 0 0  0.558 0.442 0 0 0  0 0.242 0.758 0 0  0 0 0 1 0"/></filter>
    <filter id="deuteranopia"><feColorMatrix type="matrix" values="0.625 0.375 0 0 0  0.7 0.3 0 0 0  0 0.3 0.7 0 0  0 0 0 1 0"/></filter>
    <filter id="tritanopia"><feColorMatrix type="matrix" values="0.95 0.05 0 0 0  0 0.433 0.567 0 0  0 0.475 0.525 0 0  0 0 0 1 0"/></filter>
  `;
  document.body.appendChild(svg);
})();
