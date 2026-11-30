/* 페이지: 박스오피스(boxoffice.html)   만든 사람: 황규영(hwakiki)
   맡은 기능: KOBIS 일별 박스오피스 + TMDB 영화 포스터 매칭
   수업 밖 문법: 없음 */

async function loadBoxOffice() {
  const list = document.getElementById("boxoffice");
  setState(list, "loading", "어제 박스오피스를 불러오는 중입니다.");
  try {
    const data = await fetchJSON(
      kobisUrl("boxoffice/searchDailyBoxOfficeList", { targetDt: yesterday() })
    );
    setState(list, "done", "");
    await renderBoxOffice(data.boxOfficeResult.dailyBoxOfficeList);
  } catch (err) {
    setState(list, "error", "박스오피스를 불러오지 못했습니다(" + err.message + ")");
  }
}
loadBoxOffice();

async function matchTmdbPoster(movie) {
  const title = (movie.movieNm || "").trim();
  if (!title) {
    return null;
  }

  try {
    const data = await fetchJSON(tmdbUrl("search/movie", { query: title }));
    const results = Array.isArray(data.results) ? data.results : [];
    if (results.length === 0) {
      return null;
    }

    const kobisYear = (movie.openDt || "").trim().slice(0, 4);
    if (kobisYear) {
      for (const item of results) {
        const tmdbYear = (item.release_date || "").slice(0, 4);
        if (tmdbYear === kobisYear && item.poster_path) {
          return item.poster_path;
        }
      }
    }

    const firstWithPoster = results.find((item) => Boolean(item.poster_path));
    return firstWithPoster ? firstWithPoster.poster_path : null;
  } catch (err) {
    return null;
  }
}

async function attachPosters(movies) {
  const list = document.getElementById("boxoffice");
  const items = list ? list.querySelectorAll(".bo-item") : [];

  for (let i = 0; i < movies.length; i++) {
    const m = movies[i];
    const posterPath = await matchTmdbPoster(m);
    if (!posterPath || !items[i]) {
      continue;
    }

    const posterBox = items[i].querySelector(".bo-poster");
    if (posterBox) {
      posterBox.innerHTML = `<img class="poster" src="${escapeHTML(posterUrl(posterPath, "w342"))}" alt="${escapeHTML(m.movieNm)} 포스터">`;
    }
  }
}

async function renderBoxOffice(movies) {
  const list = document.getElementById("boxoffice");
  let html = "";
  for (const m of movies) {
    html += `
      <li class="bo-item">
        <span class="bo-rank">${escapeHTML(m.rank)}</span>
        <div class="bo-poster"><div class="poster-fallback">${escapeHTML(m.movieNm ? m.movieNm[0] : "?")}</div></div>
        <div class="bo-info">
          <h2>${escapeHTML(m.movieNm)}</h2>
          <p>개봉 ${escapeHTML((m.openDt || "").trim() || "정보 없음")}</p>
          <p>누적 관객 ${formatNumber(m.audiAcc)}명(어제 ${formatNumber(m.audiCnt)}명)</p>
          <p class="bo-change">순위 변동 ${changeText(m)}</p>
        </div>
      </li>`;
  }
  list.innerHTML = html;

  if (movies.length === 0) {
    setState(list, "empty", "어제 박스오피스 자료가 없습니다.");
    return;
  }

  await attachPosters(movies);
}

function formatNumber(n) {
  return Number(n).toLocaleString("ko-KR");
}

function changeText(m) {
  if (m.rankOldAndNew === "NEW") {
    return "NEW";
  }
  const n = Number(m.rankInten);
  if (n > 0) {
    return "▲ " + n;
  }
  if (n < 0) {
    return "▼ " + (-n);
  }
  return "-";
}