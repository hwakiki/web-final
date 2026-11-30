/* 페이지: 보드(index.html)   만든 사람: 황규영(hwakiki)
   맡은 기능: 실시간 목록, 요청을 바꾸는 검색, 정렬 3가지, 찜과 찜 모두 지우기
   수업 밖 문법: 없음 */

let movies = [];

function sortBy(list, key, desc = false) {
  const sign = desc ? -1 : 1;
  return [...list].sort((a, b) => {
    let result = 0;
    if (typeof a[key] === "string") {
      result = a[key].localeCompare(b[key], "ko");
    } else {
      result = a[key] - b[key];
    }
    return result * sign;
  });
}

function renderCards(list) {
  const board = document.getElementById("board");
  const liked = loadLiked().map(Number);
  board.innerHTML = "";

  for (const m of list) {
    const card = document.createElement("article");
    card.className = "card";
    if (m.rating >= 8) {
      card.classList.add("hot");
    }
    card.setAttribute("data-id", m.id);

    let posterHtml = "";
    if (m.poster === null) {
      card.classList.add("no-poster");
      posterHtml = `<div class="poster-fallback">${escapeHTML(m.title ? m.title[0] : "?")}</div>`;
    } else {
      posterHtml = `<img class="poster" src="${escapeHTML(posterUrl(m.poster, "w342"))}" alt="${escapeHTML(m.title)} 포스터">`;
    }

    const ratingText = m.rating > 0 ? m.rating.toFixed(1) : "평점 없음";
    const isLiked = liked.includes(Number(m.id));
    const likeClass = isLiked ? "like liked" : "like";

    card.innerHTML = `
      ${posterHtml}
      <span class="badge">${ratingText}</span>
      <div class="info">
        <h2>${escapeHTML(m.title)}</h2>
        <p class="year">${escapeHTML(m.year || "개봉일 미정")}</p>
        <p class="overview">${escapeHTML(m.overview ?? "")}</p>
        <button class="${likeClass}" type="button" data-id="${m.id}" aria-pressed="${isLiked}" aria-label="${escapeHTML(m.title)} 찜">${isLiked ? "♥" : "♡"}</button>
      </div>
    `;
    board.appendChild(card);
  }

  document.getElementById("likeCount").textContent = liked.length;

  const countEl = document.getElementById("count");
  if (countEl) {
    countEl.textContent = list.length + "편";
  }

  if (list.length === 0) {
    setState(board, "empty", "조건에 맞는 영화가 없습니다.");
  } else {
    setState(board, "done", "");
  }
}

function getView() {
  const sortKey = document.getElementById("sort").value;
  return sortBy(movies, sortKey, sortKey !== "title");
}

function refresh() {
  renderCards(getView());
}

async function loadMovies(keyword = "") {
  const board = document.getElementById("board");
  const trimmed = keyword.trim();

  setState(
    board,
    "loading",
    trimmed ? `"${trimmed}" 검색 결과를 불러오는 중입니다.` : "영화 목록을 불러오는 중입니다."
  );

  try {
    const url = trimmed
      ? tmdbUrl("search/movie", { query: trimmed })
      : tmdbUrl("movie/now_playing", { region: "KR" });
    const data = await fetchJSON(url);
    movies = Array.isArray(data.results) ? data.results.map(toMovie) : [];
    refresh();
  } catch (err) {
    movies = [];
    board.innerHTML = "";
    setState(board, "error", "목록을 불러오지 못했습니다(" + err.message + ")");
  }
}

document.getElementById("q").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    loadMovies(e.target.value);
  }
});

document.getElementById("q").addEventListener("input", (e) => {
  if (e.target.value.trim() === "") {
    loadMovies("");
  }
});

document.getElementById("sort").addEventListener("change", refresh);

const clearLikesBtn = document.getElementById("clearLikes");
if (clearLikesBtn) {
  clearLikesBtn.addEventListener("click", () => {
    saveLiked([]);
    refresh();
  });
}

document.getElementById("board").addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (!card) return;

  const id = Number(card.getAttribute("data-id"));

  if (e.target.closest(".like")) {
    const liked = loadLiked().map(Number);
    const i = liked.indexOf(id);
    if (i === -1) {
      liked.push(id);
    } else {
      liked.splice(i, 1);
    }
    saveLiked(liked);
    refresh();
    return;
  }

  location.href = "detail.html?id=" + id;
});

loadMovies();