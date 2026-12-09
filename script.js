document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  // 2. Project Category Filter (Main Page)
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  if (filterButtons.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");

        projectCards.forEach((card) => {
          const category = card.getAttribute("data-category");
          card.style.display = filter === "all" || filter === category ? "flex" : "none";
        });
      });
    });
  }

  // 3. Copy Email Button (Main Page)
  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText("gugulethudladla824@gmail.com").then(() => {
        const originalHTML = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
        setTimeout(() => {
          copyBtn.innerHTML = originalHTML;
        }, 2000);
      });
    });
  }

  // 4. Copy Code / SQL Query Buttons (Project Pages)
  const copyCodeBtns = document.querySelectorAll(".copy-code-btn");
  copyCodeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const codeBlock = btn.closest(".code-window").querySelector("pre");
      navigator.clipboard.writeText(codeBlock.innerText).then(() => {
        const originalText = btn.innerText;
        btn.innerText = "Copied!";
        setTimeout(() => {
          btn.innerText = originalText;
        }, 2000);
      });
    });
  });

  // 5. Dimmed Interactive Floating Code Background (All Pages)
  const bgCanvas = document.getElementById("bgCodeCanvas");
  if (bgCanvas) {
    const ctx = bgCanvas.getContext("2d");
    const codeSnippets = [
      "SELECT * FROM risk_models",
      "df.groupby('region').agg()",
      "WoE = ln(%Good / %Bad)",
      "JOIN vitality_activity v",
      "PublicDAO.findById(id)",
      "AUC-ROC: 0.842",
      "pd.merge(members, claims)",
      "WHERE default_flag = 1",
      "COUNT(DISTINCT member_id)",
      "RecipeMatcher(R ⊆ P)",
      "SQLiteDatabase.query()",
      "IV > 0.30 // Strong"
    ];

    let width = (bgCanvas.width = window.innerWidth);
    let height = (bgCanvas.height = window.innerHeight);
    const mouse = { x: -9999, y: -9999 };

    window.addEventListener("resize", () => {
      width = bgCanvas.width = window.innerWidth;
      height = bgCanvas.height = window.innerHeight;
    });

    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener("mouseleave", () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    const particles = Array.from({ length: 24 }, (_, i) => ({
      text: codeSnippets[i % codeSnippets.length],
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.14 - Math.random() * 0.2,
      size: 11 + Math.floor(Math.random() * 2)
    }));

    function drawFloatingCode() {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);

        // Kept subtle and dimmed so foreground text stays effortless to read
        let alpha = 0.085;
        if (dist < 170) {
          const force = (170 - dist) / 170;
          p.x += (dx / (dist || 1)) * force * 1.2;
          p.y += (dy / (dist || 1)) * force * 1.2;
          alpha = 0.085 + force * 0.22;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -30) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }
        if (p.x < -190) p.x = width + 20;
        if (p.x > width + 190) p.x = -170;

        ctx.font = `${p.size}px "JetBrains Mono", monospace`;
        ctx.fillStyle = `rgba(92, 225, 230, ${alpha.toFixed(3)})`;
        ctx.fillText(p.text, p.x, p.y);
      });

      requestAnimationFrame(drawFloatingCode);
    }

    drawFloatingCode();
  }

  // 6. Hero Role Cycler & Interactive Code Snippet Switcher
  const roleEl = document.getElementById("typewriterRole");
  if (roleEl) {
    const roles = [
      "Data Analytics & BI Reporting",
      "Credit Risk & Predictive Modeling",
      "SQL & Relational Database Design",
      "Java & Full-Stack Software Dev"
    ];
    let roleIdx = 0;
    setInterval(() => {
      roleIdx = (roleIdx + 1) % roles.length;
      roleEl.style.opacity = "0";
      setTimeout(() => {
        roleEl.textContent = roles[roleIdx];
        roleEl.style.opacity = "1";
      }, 240);
    }, 3400);
  }

  const heroCodeToggle = document.getElementById("heroCodeToggle");
  if (heroCodeToggle) {
    const langEl = document.getElementById("snippetLang");
    const bodyEl = document.getElementById("snippetBody");
    const snippets = [
      {
        lang: "SQL • Click to cycle",
        html: `<span>SELECT</span> impact, insights<br /><span>FROM</span> data_and_code<br /><span>WHERE</span> execution = <span>'reliable'</span>;`
      },
      {
        lang: "Python • Click to cycle",
        html: `<span>df</span>.groupby(<span>'risk_tier'</span>)[<span>'default'</span>]<br />  .mean().round(<span>4</span>) <span># 0.1998</span>`
      },
      {
        lang: "Java • Click to cycle",
        html: `<span>if</span> (pantry.containsAll(recipe)) {<br />  <span>return</span> Status.READY_TO_COOK;<br />}`
      }
    ];
    let snipIdx = 0;
    heroCodeToggle.addEventListener("click", () => {
      snipIdx = (snipIdx + 1) % snippets.length;
      langEl.textContent = snippets[snipIdx].lang;
      bodyEl.innerHTML = snippets[snipIdx].html;
    });
  }

  // 7. Ambient Mesh Wave Animation (Hero Canvas)
  const canvas = document.getElementById("waveCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let width, height, phase = 0;

    function resizeCanvas() {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    }

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    function drawWaves() {
      ctx.clearRect(0, 0, width, height);
      const lines = 18;
      for (let i = 0; i < lines; i++) {
        ctx.beginPath();
        const progress = i / lines;
        ctx.strokeStyle =
          i % 2 === 0
            ? `rgba(92, 225, 230, ${0.08 + progress * 0.18})`
            : `rgba(147, 51, 234, ${0.08 + progress * 0.22})`;
        ctx.lineWidth = 1.2;

        for (let x = 0; x <= width; x += 8) {
          const y =
            height * 0.52 +
            Math.sin(x * 0.012 + phase + i * 0.25) * (35 + i * 2.5) +
            Math.cos(x * 0.006 - phase * 0.7) * 20;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      phase += 0.018;
      requestAnimationFrame(drawWaves);
    }

    drawWaves();
  }

  // 8. Dashboard & App Screenshot Lightbox Modal
  const modal = document.getElementById("lightboxModal");
  const modalImg = document.getElementById("lightboxImg");
  const closeBtn = document.getElementById("lightboxClose");

  if (modal && modalImg) {
    document.querySelectorAll("[data-lightbox] img").forEach((img) => {
      img.addEventListener("click", () => {
        modalImg.src = img.src;
        modalImg.alt = img.alt;
        modal.classList.add("open");
      });
    });

    const closeModal = () => modal.classList.remove("open");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  // 9. Smart Pantry Interactive RecipeMatcher Demo
  const togglesContainer = document.getElementById("ingredientToggles");
  const resultsContainer = document.getElementById("matchedRecipesList");

  if (togglesContainer && resultsContainer) {
    const recipes = [
      { name: "Classic Cheese & Tomato Toastie", req: ["bread", "cheese", "tomatoes"] },
      { name: "Spanish Onion & Tomato Omelette", req: ["eggs", "onion", "tomatoes"] },
      { name: "Fluffy Cheesy Scrambled Eggs", req: ["eggs", "cheese"] },
      { name: "Spinach & Feta-Style Omelette", req: ["eggs", "spinach", "cheese"] },
      { name: "One-Pot Chicken & Tomato Rice", req: ["chicken", "rice", "tomatoes", "onion"] },
      { name: "Garlic-Style Chicken & Spinach Bowl", req: ["chicken", "spinach", "rice"] }
    ];

    function renderMatchedRecipes() {
      const activeSet = new Set(
        Array.from(togglesContainer.querySelectorAll(".ing-chip.active")).map((b) =>
          b.getAttribute("data-ing")
        )
      );

      const matched = recipes.filter((r) => r.req.every((item) => activeSet.has(item)));

      if (matched.length === 0) {
        resultsContainer.innerHTML =
          '<p class="recipe-empty">No 100% subset match found. Toggle more ingredients in Set P.</p>';
        return;
      }

      resultsContainer.innerHTML = matched
        .map(
          (r) =>
            `<div class="recipe-result"><strong>${r.name}</strong><span>R ⊆ P (${r.req.length}/${r.req.length})</span></div>`
        )
        .join("");
    }

    togglesContainer.querySelectorAll(".ing-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        chip.classList.toggle("active");
        renderMatchedRecipes();
      });
    });

    renderMatchedRecipes();
  }
});
