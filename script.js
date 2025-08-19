// Progress tracking simulyatsiya
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("math-progress").style.width = "70%";
  document.getElementById("physics-progress").style.width = "45%";
  document.getElementById("english-progress").style.width = "85%";
});

// Fan resurslari
function showResource(subject) {
  const box = document.getElementById("resource-box");
  let content = "";

  const resources = {
    matematika: {
      title: "📐 Matematika darslari",
      video: "https://www.youtube.com/embed/v8VSDg_WQlA",
      pdf: "materiallar/matematika.pdf"
    },
    fizika: {
      title: "⚡ Fizika darslari",
      video: "https://www.youtube.com/embed/wUgYa5YLBbM",
      pdf: "materiallar/fizika.pdf"
    },
    ingliz: {
      title: "📝 Ingliz tili darslari",
      video: "https://www.youtube.com/embed/HAnw168huqA",
      pdf: "materiallar/ingliz.pdf"
    },
    kimyo: {
      title: "🧪 Kimyo darslari",
      video: "https://www.youtube.com/embed/FSyAehMdpyI",
      pdf: "materiallar/kimyo.pdf"
    },
    biologiya: {
      title: "🧬 Biologiya darslari",
      video: "https://www.youtube.com/embed/3TD6KAMy7D4",
      pdf: "materiallar/biologiya.pdf"
    },
    tarix: {
      title: "📜 Tarix darslari",
      video: "https://www.youtube.com/embed/6E9WU9TGrec",
      pdf: "materiallar/tarix.pdf"
    },
    geografiya: {
      title: "🌍 Geografiya darslari",
      video: "https://www.youtube.com/embed/3Kq1MIfTWCE",
      pdf: "materiallar/geografiya.pdf"
    },
    informatika: {
      title: "💻 Informatika darslari",
      video: "https://www.youtube.com/embed/3Kq1MIfTWCE",
      pdf: "materiallar/informatika.pdf"
    }
  };

  if (resources[subject]) {
    let r = resources[subject];
    content = `
      <h3>${r.title}</h3>
      <iframe width="560" height="315" src="${r.video}" frameborder="0" allowfullscreen></iframe>
      <br>
      <a href="${r.pdf}" download class="btn">📥 PDF Yuklab olish</a>
    `;
  } else {
    content = "<p>Bu fan uchun resurslar hali qo‘shilmagan.</p>";
  }

  box.innerHTML = content;
  box.style.display = "block";
}

