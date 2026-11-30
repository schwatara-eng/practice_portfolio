const background = document.querySelector(".page-background");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const categoryColors = {
  video: "#9d527c",
  apps: "#745da6",
  publishing: "#9b6b50",
  journalism: "#487d91",
};
const projectColors = new Map([
  ["TODAY'S ROCK — 오늘의 록", "#a34f48"],
  ["YOUR FLOW — 요가 루틴 빌더", "#608568"],
  ["drawing SOOBI", "#a66d48"],
  ["서울 교통안전 라이브", "#488b79"],
  ["서울 선거 라이브", "#425c99"],
  ["낱권 — AI 출판 웹앱", "#6b3a78"],
]);
let glowAnimation;

function showArrivalGlow(frame) {
  if (reducedMotion.matches) return;

  glowAnimation?.cancel();
  const transparentGlow = "0 0 4px 0 rgb(232 193 255 / 0%)";
  glowAnimation = frame.animate(
    [
      { boxShadow: transparentGlow },
      { boxShadow: "0 0 16px 4px rgb(232 193 255 / 42%)", offset: 0.3 },
      { boxShadow: "0 0 24px 7px rgb(232 193 255 / 0%)" },
    ],
    { duration: 1200, easing: "ease-out" }
  );
}

const PROFILE = {
  name: "최미라",
  bio: "AI를 배우는 출판편집자",
  video: "images/profile-loop-mobile.mp4",
  photo: "images/눈물은행 사물 - 눈물은행 통장.png",  // 프로필 사진 주소. 예: "images/me.jpg" (비우면 이름 첫 글자가 보여요)
  email: "schwatara@gmail.com",
};

// ---------- 소개 섹션 ----------
// 각 항목은 [이름, 오른쪽에 작게 보일 글자] 형태예요.
const ABOUT = [

  {
    title: "수강 과목",
    items: [["MBC AI 데이터 저널리즘 전문가 과정", "2026. 9-12"]]
  },

];

function showProfile() {
  document.getElementById("logo-name").textContent = PROFILE.name;
  document.getElementById("footer-name").textContent = PROFILE.name;
  document.getElementById("bio").textContent = PROFILE.bio;

  // 프로필 사진 (없으면 이름 첫 글자)
  const avatar = document.getElementById("avatar");
  if (PROFILE.video) {
    const video = document.createElement("video");
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;
    video.poster = PROFILE.photo;
    video.setAttribute("aria-label", "프로필 영상");
    video.src = PROFILE.video;
    const playButton = document.createElement("button");
    playButton.type = "button";
    playButton.className = "profile-video-play";
    playButton.textContent = "영상 재생";
    playButton.hidden = !reducedMotion.matches;

    function playProfileVideo() {
      video.play().catch(() => { playButton.hidden = false; });
    }

    playButton.addEventListener("click", playProfileVideo);
    video.addEventListener("playing", () => { playButton.hidden = true; });
    avatar.replaceChildren(video, playButton);
    if (!reducedMotion.matches) playProfileVideo();
  } else if (PROFILE.photo) {
    avatar.innerHTML = `<img src="${PROFILE.photo}" alt="프로필 사진">`;
  } else {
    avatar.textContent = PROFILE.name[0];
  }

  // 소개 섹션 (사용 툴 / 수강 과목 / 관심 분야)
  let aboutHTML = "";
  for (const group of ABOUT) {
    let listHTML = "";
    for (const item of group.items) {
      listHTML += `<li>${item[0]} <span>${item[1]}</span></li>`;
    }
    aboutHTML += `
      <div>
        <h4>${group.title}</h4>
        <ul>${listHTML}</ul>
      </div>`;
  }
  document.getElementById("about-grid").innerHTML = aboutHTML;

  for (const id of ["contact-list", "dialog-contact-list"]) {
    const contactList = document.getElementById(id);
    const email = element("a", PROFILE.email);
    email.href = `mailto:${PROFILE.email}`;
    const copyButton = element("button", "복사", "copy-button");
    copyButton.type = "button";
    let resetLabel;
    copyButton.addEventListener("click", async () => {
      clearTimeout(resetLabel);
      try {
        await navigator.clipboard.writeText(PROFILE.email);
        copyButton.textContent = "복사됨";
      } catch {
        copyButton.textContent = "직접 복사해 주세요";
      }
      resetLabel = setTimeout(() => { copyButton.textContent = "복사"; }, 1500);
    });
    contactList.append(element("span", "이메일"), email, copyButton);
  }
}


const reporterToggle = document.getElementById("reporter-toggle");
const reporterStatus = document.getElementById("reporter-status");
const reporterLabel = document.getElementById("reporter-action");
let stopReporter;

const projectLines = new Map([
  ["숫자로 보는 2026 아이치·나고야 아시안 게임", "아시안 게임을 숫자로 소개해요."],
  ["폭염 뉴스", "폭염 때 기억할 행동을 영상에 담았어요."],
  ["오늘의 록", "날씨와 기분에 맞는 록을 골라줘요."],
  ["프롬프트 주세요", "영상 제작에 쓸 프롬프트를 만들어요."],
  ["나무 자세, 흔들려도 괜찮습니다 🌳 브릭샤사나 | 1분 아사나 EP.1", "나무 자세를 1분 영상으로 만났어요."],
  ["YOUR FLOW — 요가 루틴 빌더", "요가 자세를 골라 나만의 루틴을 만들어요."],
  ["OpenWeather 비동기 패턴 실습", "날씨 API로 비동기 처리를 연습했어요."],
  ["TODAY'S ROCK — 오늘의 록", "록 음악을 추천하고 뮤지션 이야기도 들려줘요."],
  ["PROMPT CRAFT — AI 영상 콘텐츠 제작 도구", "영상 기획부터 대본까지 단계별로 정리해요."],
  ["최미라의 출판편집 포트폴리오", "참여한 도서와 편집 작업을 모았어요."],
  ["몸을 지탱하는 것과 버티는 것은 어떻게 다를까요? 아도무카스바나사나 | 1분 아사나 EP.2", "아도무카스바나사나를 1분에 소개해요."],
  ["가슴을 연다는 건 어떤 의미일까요? 🐍 부장가사나 | 1분 아사나 EP.3", "가슴을 여는 요가 자세를 소개해요."],
  ["싸우지 않는 전사의 힘 🙏 비라바드라사나1번 | 1분 아사나 EP.4", "전사 자세를 1분 영상으로 만나요."],
  ["MOONLIGHT TAROT — 달빛 타로", "카드를 고르면 AI가 타로를 해석해요."],
  ["서울 교통안전 라이브", "서울의 고령 보행사고를 지도에서 살펴봐요."],
  ["drawing SOOBI", "친구에게 선물한 소수빈 팬아트 전시예요."],
  ["서울 선거 라이브", "서울시장 개표 흐름을 다시 재생해 볼 수 있어요."],
]);

function describeNearbyWork(x, y) {
  const glowDistance = 48;
  const profileFrame = document.getElementById("avatar");

  function distanceToFrame(frame) {
    const { left, right, top, bottom } = frame.getBoundingClientRect();
    if (bottom <= 0 || top >= window.innerHeight) return Infinity;

    const horizontalGap = Math.max(left - x, x - right, 0);
    const verticalGap = Math.max(top - y, y - bottom, 0);
    return Math.hypot(horizontalGap, verticalGap);
  }

  if (profileFrame?.querySelector("img, video") && distanceToFrame(profileFrame) <= glowDistance) {
    showArrivalGlow(profileFrame);
    return "중력이 중심으로 향하는 모래시계 AI 이미지예요.";
  }

  let nearestFrame;
  let shortestDistance = Infinity;

  document.querySelectorAll("#card-grid [data-work-index], #work-preview [data-work-index]").forEach((frame) => {
    const distance = distanceToFrame(frame);
    if (distance >= shortestDistance) return;

    shortestDistance = distance;
    nearestFrame = frame;
  });

  if (shortestDistance <= glowDistance) showArrivalGlow(nearestFrame);

  const work = works[Number(nearestFrame?.dataset.workIndex)]
    || works.find((item) => projectLines.has(item.title));
  if (!work) return "";

  const description = projectLines.get(work.title) || "이 페이지에서 자세히 볼 수 있어요.";
  return `「${work.title}」 — ${description}`;
}

reporterToggle.addEventListener("click", async function () {
  if (stopReporter) {
    stopReporter();
    stopReporter = undefined;
    reporterLabel.textContent = "켜기";
    reporterToggle.setAttribute("aria-pressed", "false");
    reporterStatus.hidden = true;
    return;
  }

  reporterToggle.disabled = true;
  reporterStatus.hidden = false;
  reporterStatus.textContent = "당최를 불러오는 중…";
  try {
    const { startReporter } = await import("./reporter.js");
    stopReporter = await startReporter(describeNearbyWork, reporterToggle);
    reporterLabel.textContent = "끄기";
    reporterToggle.setAttribute("aria-pressed", "true");
    reporterStatus.textContent = "화면의 빈 곳을 클릭해봐.";
  } catch {
    reporterStatus.textContent = "당최를 불러오지 못했어요. 다시 시도해 주세요.";
  } finally {
    reporterToggle.disabled = false;
  }
});

// 아바타 버튼 드래그: 살짝 누르면 토글, 끌면 위치 이동
(function makeReporterDraggable() {
  const controls = reporterToggle.closest(".reporter-controls");
  const dragThreshold = 6;
  const storageKey = "reporter-position";
  let drag;
  let suppressClick = false;

  function clampPosition(left, top) {
    const { width, height } = reporterToggle.getBoundingClientRect();
    const margin = 8;
    const maxLeft = Math.max(margin, window.innerWidth - width - margin);
    const maxTop = Math.max(margin, window.innerHeight - height - margin);
    return {
      left: Math.min(Math.max(left, margin), maxLeft),
      top: Math.min(Math.max(top, margin), maxTop),
    };
  }

  function placeAt(left, top) {
    const position = clampPosition(left, top);
    controls.classList.add("is-floating");
    controls.style.left = `${position.left}px`;
    controls.style.top = `${position.top}px`;
    controls.classList.toggle("status-on-right", position.left < window.innerWidth / 2);
    controls.classList.toggle("status-above", position.top > window.innerHeight - 140);
    return position;
  }

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && Number.isFinite(saved.left) && Number.isFinite(saved.top)) placeAt(saved.left, saved.top);
  } catch {}

  reporterToggle.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || reporterToggle.disabled) return;
    const rect = reporterToggle.getBoundingClientRect();
    drag = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top,
      moved: false,
    };
    // 기본 동작(이미지 끌기·텍스트 선택)을 막아야 드래그가 끊기지 않음
    event.preventDefault();
    reporterToggle.focus({ preventScroll: true });
    reporterToggle.setPointerCapture(event.pointerId);
  });

  reporterToggle.addEventListener("pointermove", (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    if (!drag.moved && Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < dragThreshold) return;
    drag.moved = true;
    controls.classList.add("is-dragging");
    placeAt(event.clientX - drag.offsetX, event.clientY - drag.offsetY);
  });

  function endDrag(event) {
    if (!drag || event.pointerId !== drag.id) return;
    if (drag.moved) {
      // 브라우저에 따라 드래그 후 click이 안 올 수도 있어서 잠깐만 막음
      suppressClick = true;
      setTimeout(() => { suppressClick = false; }, 0);
      controls.classList.remove("is-dragging");
      const position = placeAt(parseFloat(controls.style.left), parseFloat(controls.style.top));
      try { localStorage.setItem(storageKey, JSON.stringify(position)); } catch {}
    }
    drag = undefined;
  }
  reporterToggle.addEventListener("pointerup", endDrag);
  reporterToggle.addEventListener("pointercancel", endDrag);

  // 드래그 직후 발생하는 click은 토글로 처리하지 않음
  reporterToggle.addEventListener("click", (event) => {
    if (!suppressClick) return;
    suppressClick = false;
    event.stopImmediatePropagation();
    event.preventDefault();
  }, true);

  window.addEventListener("resize", () => {
    if (controls.classList.contains("is-floating")) {
      placeAt(parseFloat(controls.style.left), parseFloat(controls.style.top));
    }
  });
})();

const categories = [
  { id: "video", label: "AI 영상·콘텐츠", featured: "숫자로 보는 2026 아이치·나고야 아시안 게임" },
  { id: "apps", label: "웹앱·자동화", featured: "TODAY'S ROCK — 오늘의 록" },
  { id: "publishing", label: "편집·웹 프로젝트", featured: "최미라의 출판편집 포트폴리오" },
  { id: "journalism", label: "데이터 저널리즘", featured: "서울 교통안전 라이브" },
];

let works = [];

function categoryFor(work) {
  if (work.category === "데이터 저널리즘" || work.title === "서울 교통안전 라이브") return "journalism";
  if (work.category === "AI영상") return "video";
  if (work.category === "웹사이트") return "publishing";
  return "apps";
}

// 상세화면 제목: 각 사이트 로고와 같은 서체로 표시할 부분
const titleLogoFonts = new Map([
  ["TODAY'S ROCK — 오늘의 록", { logo: "TODAY'S ROCK", className: "title-rock" }],
  ["YOUR FLOW — 요가 루틴 빌더", { logo: "YOUR FLOW", className: "title-flow" }],
  ["PROMPT CRAFT — AI 영상 콘텐츠 제작 도구", { logo: "PROMPT CRAFT", className: "title-prompt" }],
  ["MOONLIGHT TAROT — 달빛 타로", { logo: "MOONLIGHT TAROT", className: "title-tarot" }],
  ["서울 교통안전 라이브", { logo: "서울 교통안전 라이브", className: "title-paperlogy" }],
  ["서울 선거 라이브", { logo: "서울 선거 라이브", className: "title-paperlogy" }],
  ["drawing SOOBI", { logo: "drawing SOOBI", className: "title-soobi" }],
  ["낱권 — AI 출판 웹앱", { logo: "낱권", className: "title-natkwon" }],
]);

function makeWorkTitle(title) {
  const heading = element("h3");
  const font = titleLogoFonts.get(title);
  const at = font ? title.indexOf(font.logo) : -1;
  if (at < 0) {
    heading.append(element("span", title, "title-logo"));
    return heading;
  }
  heading.append(
    title.slice(0, at),
    element("span", font.logo, `title-logo ${font.className}`),
    title.slice(at + font.logo.length),
  );
  return heading;
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function makeWorkImage(src, eager = false) {
  const image = element("img");
  image.src = src;
  image.alt = "";
  image.loading = eager ? "eager" : "lazy";
  return image;
}

function makeWorkDetails(work) {
  const panel = element("div", "", "work-details");
  for (const src of (work.images || []).slice(1)) {
    panel.append(makeWorkImage(src));
  }
  if (work.process?.trim()) {
    panel.append(element("h4", "작업 과정"), element("p", work.process));
  }
  if (work.features) {
    const features = Array.isArray(work.features) ? work.features.join("\n") : work.features;
    panel.append(element("h4", "주요 기능"), element("p", features));
  }
  if (work.tools) panel.append(element("p", work.tools, "work-meta"));

  const links = element("div", "", "work-links");
  if (work.serviceEnded) links.append(element("span", "서비스 종료", "work-service-status"));
  for (const [label, url] of [["방문하기 ↗", work.app], ["원본 보기 ↗", work.file]]) {
    if (!url || url === "미공개") continue;
    const link = element("a", label);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    links.append(link);
  }
  panel.append(links);
  return panel;
}

function renderWork(work) {
  const article = element("article", "", "work-card");
  article.dataset.workIndex = works.indexOf(work);
  const media = work.youtube
    ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(work.youtube)}`
    : work.embed;

  if (media) {
    const video = element("iframe");
    video.src = media;
    video.title = work.title;
    video.allowFullscreen = true;
    article.append(video);
  }
  const cover = work.detailImage || work.images?.[0];
  const site = work.app && work.app !== "미공개" ? work.app : "";
  if (!media && site && work.embedSite !== false) {
    const frame = element("iframe", "", "site-embed");
    frame.src = site;
    frame.title = `${work.title} 사이트 미리보기`;
    frame.loading = "lazy";
    frame.referrerPolicy = "no-referrer";
    frame.allow = "geolocation; autoplay; fullscreen; clipboard-write";
    article.append(frame);
  } else if (!media && cover) {
    const image = makeWorkImage(cover, true);
    image.alt = work.title;
    if (work.app && work.app !== "미공개") {
      const link = element("a");
      link.href = work.app;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", `${work.title} 사이트 열기 (새 탭)`);
      link.style.display = "block";
      link.style.outlineOffset = "-4px";
      image.style.width = "100%";
      link.append(image);
      article.append(link);
    } else {
      article.append(image);
    }
  }

  const copy = element("div", "", "work-copy");
  copy.append(element("p", [work.category, work.course, work.date].filter(Boolean).join(" · "), "work-meta"));
  copy.append(makeWorkTitle(work.title));
  if (work.intent) copy.append(element("p", work.intent));
  copy.append(makeWorkDetails(work));
  article.append(copy);
  return article;
}

function animateWorkPreview(thumbnail, card) {
  const from = thumbnail.getBoundingClientRect();
  const to = card.getBoundingClientRect();
  if (!from.width || !from.height || !to.width || !to.height ||
      to.bottom <= 0 || to.top >= window.innerHeight) return;

  const startStyle = getComputedStyle(thumbnail);
  const endStyle = getComputedStyle(card);
  const frame = element("div", "", "work-preview-flight");
  const contents = thumbnail.cloneNode(true);
  contents.tabIndex = -1;
  // 사이트 임베딩 상세화면은 썸네일 이미지가 먼저 비치지 않도록 이미지를 빼고 띄운다
  if (card.querySelector(".site-embed")) contents.querySelectorAll("img").forEach((img) => img.remove());
  contents.style.width = `${from.width}px`;
  frame.setAttribute("aria-hidden", "true");
  frame.inert = true;
  frame.append(contents);
  document.body.append(frame);

  function frameShape(rect, style) {
    return {
      left: `${rect.left}px`,
      top: `${rect.top}px`,
      width: `${rect.width}px`,
      height: `${rect.height}px`,
      backgroundColor: style.backgroundColor,
      borderColor: style.borderColor,
      borderRadius: style.borderRadius,
    };
  }

  card.inert = true;
  card.style.opacity = "0";
  contents.animate([{ opacity: 1 }, { opacity: 0 }], {
    duration: 170,
    easing: "ease-out",
    fill: "forwards",
  });
  const flight = frame.animate([frameShape(from, startStyle), frameShape(to, endStyle)], {
    duration: 350,
    easing: "cubic-bezier(0.2, 0.65, 0.25, 1)",
    fill: "forwards",
  });

  function finish(reveal = false) {
    if (!frame.isConnected) return;

    window.removeEventListener("scroll", interrupt, true);
    window.removeEventListener("resize", interrupt);
    flight.cancel();
    frame.remove();
    card.inert = false;
    card.style.removeProperty("opacity");
    if (reveal) card.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 90,
      easing: "ease-out",
    });
  }

  function interrupt() {
    finish();
  }

  flight.onfinish = () => finish(true);
  window.addEventListener("scroll", interrupt, { capture: true, passive: true });
  window.addEventListener("resize", interrupt);
  return interrupt;
}

function renderWorks() {
  const sidebar = document.getElementById("card-grid");
  const preview = document.getElementById("work-preview");
  const buttons = new Map();
  let selectedButton;

  let clearPreviewMotion;

  function selectWork(work, animate = false) {
    const nextButton = buttons.get(work);
    if (nextButton === selectedButton) return;

    clearPreviewMotion?.();
    selectedButton?.removeAttribute("aria-current");
    selectedButton = nextButton;
    selectedButton.setAttribute("aria-current", "true");
    const card = renderWork(work);
    preview.replaceChildren(card);
    preview.scrollTop = 0;
    if (animate && !reducedMotion.matches) {
      clearPreviewMotion = animateWorkPreview(selectedButton, card);
    }
  }

  const sections = document.createDocumentFragment();
  for (const category of categories) {
    const group = works.filter((work) => categoryFor(work) === category.id);
    if (!group.length) continue;

    const section = element("section", "", "work-group");
    section.id = category.id;
    section.append(element("h3", category.label));
    const cluster = element("div", "", "work-cluster");
    for (const work of group) {
      const button = element("button", "", "work-thumb");
      button.type = "button";
      button.dataset.workIndex = works.indexOf(work);
      button.setAttribute("aria-controls", preview.id);
      if (work.images?.[0]) button.append(makeWorkImage(work.images[0]));
      button.append(element("span", work.title));
      button.addEventListener("click", () => {
        selectWork(work, true);
        const color = projectColors.get(work.title) ?? categoryColors[category.id];
        background.style.setProperty("--paper-accent", color);
      });
      buttons.set(work, button);
      cluster.append(button);
    }
    section.append(cluster);
    sections.append(section);
  }

  sidebar.replaceChildren(sections);
  if (!works.length) {
    sidebar.append(element("p", "표시할 작품이 없어요."));
    return;
  }

  const groupId = window.location.hash.slice(1);
  const group = categories.find((category) => category.id === groupId) || categories[0];
  selectWork(
    works.find((work) => work.title === group.featured)
    || works.find((work) => categoryFor(work) === group.id)
    || works[0]
  );
}

showProfile();
document.querySelectorAll(".menu [data-dialog]").forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById(button.dataset.dialog).showModal();
  });
});
fetch("data.json")
  .then((response) => {
    if (!response.ok) throw new Error("작품 목록 요청 실패");
    return response.json();
  })
  .then((data) => {
    works = data;
    renderWorks();
  })
  .catch(() => {
    document.querySelector("#card-grid [role='status']").textContent =
      "작품 목록을 불러오지 못했어요. 페이지를 새로고침해 주세요.";
  });
