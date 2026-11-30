/* 페이지: 상세(detail.html)   만든 사람: 황규영(hwakiki)
   맡은 기능: 영화 상세 두 번째 호출, 목록에 없던 정보(장르, 상영시간, 태그라인) 표시
   수업 밖 문법: 없음 */

async function loadDetail() {
  const detail = document.getElementById("detail");
  const id = getParam("id");

  if (!id) {
    setState(detail, "error", "영화 번호가 없습니다(보드에서 카드를 눌러 들어오세요).");
    return;
  }

  setState(detail, "loading", "영화 정보를 불러오는 중입니다.");

  try {
    const data = await fetchJSON(tmdbUrl("movie/" + id));
    setState(detail, "done", "");

    const movie = toMovie(data);
    document.title = movie.title + " - 영화 상세";

    let poster = `<div class="poster-fallback">${escapeHTML(movie.title ? movie.title[0] : "?")}</div>`;
    if (movie.poster !== null) {
      poster = `<img class="poster" src="${escapeHTML(posterUrl(movie.poster, "w342"))}" alt="${escapeHTML(movie.title)} 포스터">`;
    }

    const genreList = Array.isArray(data.genres) && data.genres.length > 0
      ? data.genres.map((g) => g.name).join(", ")
      : "장르 정보 없음";
    const runtimeText = data.runtime ? data.runtime + "분" : "상영시간 정보 없음";
    const taglineText = data.tagline ? `"${escapeHTML(data.tagline)}"` : "";
    const ratingText = movie.rating > 0 ? movie.rating.toFixed(1) : "평점 없음";

    detail.innerHTML = `
      ${poster}
      <div class="info">
        <h1>${escapeHTML(movie.title)}</h1>
        ${taglineText ? `<p class="tagline">${taglineText}</p>` : ""}
        <p class="meta">개봉일: ${escapeHTML(movie.date || "미정")} · 평점: ${ratingText}</p>
        <p class="meta">장르: ${escapeHTML(genreList)} · 상영시간: ${escapeHTML(runtimeText)}</p>
        <p class="overview">${escapeHTML(movie.overview)}</p>
      </div>
    `;
  } catch (err) {
    setState(detail, "error", "영화 정보를 불러오지 못했습니다(" + err.message + ")");
  }
}

loadDetail();