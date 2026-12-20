(function () {
  const root = document.documentElement;

  // 1. 다크/라이트 테마 전환 및 Highlight.js 테마 동기화
  function syncCodeTheme(theme) {
    const lightSheet = document.getElementById("hljs-light");
    const darkSheet = document.getElementById("hljs-dark");
    if (lightSheet && darkSheet) {
      lightSheet.disabled = theme === "dark";
      darkSheet.disabled = theme !== "dark";
    }
  }

  syncCodeTheme(root.dataset.theme || "light");

  const themeBtn = document.getElementById("themeBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      syncCodeTheme(next);
      try {
        localStorage.setItem("site-theme", next);
      } catch (_) {}
    });
  }

  // 2. 모바일 햄버거 메뉴 토글
  const menuBtn = document.getElementById("menuBtn");
  const mobileNav = document.getElementById("mobileNav");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      const isOpen = mobileNav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 3. 이미지 로딩 실패 시 깨진 아이콘 방지 예외 처리
  document.querySelectorAll("img").forEach(function (img) {
    img.addEventListener("error", function () {
      const parentFigure = img.closest("figure");
      if (parentFigure) {
        parentFigure.style.display = "none";
      } else {
        img.style.display = "none";
      }
    });
  });

  // 4. 글 목록 필터링 (작성자 / 태그) 및 정렬 (최신순 / 오래된순)
  const filterRoot = document.querySelector("[data-post-filter]");
  const listEl = document.getElementById("filteredArticleList");
  if (filterRoot && listEl) {
    const rows = Array.from(listEl.querySelectorAll(".article-row"));
    const countText = document.getElementById("postCountText");
    const emptyNote = document.getElementById("emptyFilterNote");
    const sortSelect = document.getElementById("sortOrderSelect");

    const params = new URLSearchParams(window.location.search);
    let activeAuthor = params.get("author") || "all";
    let activeTag = params.get("tag") || "all";

    function syncActiveButtons() {
      filterRoot.querySelectorAll("[data-filter-author]").forEach(function (btn) {
        btn.classList.toggle("active", btn.dataset.filterAuthor === activeAuthor);
      });
      filterRoot.querySelectorAll("[data-filter-tag]").forEach(function (btn) {
        btn.classList.toggle("active", btn.dataset.filterTag === activeTag);
      });
    }

    function applyFilterAndSort() {
      const order = sortSelect ? sortSelect.value : "newest";
      rows.sort(function (a, b) {
        const da = a.dataset.date || "";
        const db = b.dataset.date || "";
        return order === "oldest" ? da.localeCompare(db) : db.localeCompare(da);
      });

      let visibleCount = 0;
      rows.forEach(function (row) {
        const rowAuthor = row.dataset.author || "";
        const rowTags = (row.dataset.tags || "").split(",").filter(Boolean);

        const matchAuthor = activeAuthor === "all" || rowAuthor === activeAuthor;
        const matchTag = activeTag === "all" || rowTags.includes(activeTag);
        const visible = matchAuthor && matchTag;

        row.style.display = visible ? "" : "none";
        listEl.appendChild(row);
        if (visible) visibleCount += 1;
      });

      if (countText) {
        countText.textContent = "총 " + visibleCount + "편의 글";
      }
      if (emptyNote) {
        emptyNote.style.display = visibleCount === 0 ? "block" : "none";
      }
    }

    filterRoot.addEventListener("click", function (e) {
      const authorBtn = e.target.closest("[data-filter-author]");
      if (authorBtn) {
        activeAuthor = authorBtn.dataset.filterAuthor;
        syncActiveButtons();
        applyFilterAndSort();
        return;
      }
      const tagBtn = e.target.closest("[data-filter-tag]");
      if (tagBtn) {
        activeTag = tagBtn.dataset.filterTag;
        syncActiveButtons();
        applyFilterAndSort();
      }
    });

    if (sortSelect) {
      sortSelect.addEventListener("change", applyFilterAndSort);
    }

    syncActiveButtons();
    applyFilterAndSort();
  }

  // 5. KaTeX 수식 렌더링 및 Highlight.js 구문 강조 실행
  window.addEventListener("load", function () {
    if (window.hljs && typeof window.hljs.highlightAll === "function") {
      window.hljs.highlightAll();
    }

    if (window.renderMathInElement) {
      const target = document.querySelector(".reader-body") || document.body;
      window.renderMathInElement(target, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"],
        throwOnError: false
      });
    }
  });
})();
