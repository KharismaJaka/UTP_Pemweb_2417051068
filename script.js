const themeBtn = document.getElementById('themeToggle');
if (themeBtn) {
    themeBtn.onclick = function() {
        const body = document.getElementById('appBody');
        body.classList.toggle('dark-mode');
        this.innerText = body.classList.contains('dark-mode') ? "Mode Terang" : "Mode Gelap";
    };
}

function changeHero() {
    const title = document.getElementById('heroTitle');
    if (title) {
        title.innerText = "Liburan Mudah & Murah!";
        title.style.color = "#FFD700";
    }
}

const btnExplore = document.getElementById('btnExplore');
if (btnExplore) {
    btnExplore.addEventListener('click', function() {
        const extra = document.getElementById('extraContent');
        const info = document.createElement('div');
        info.className = "alert alert-primary mt-3 border-0 rounded-4 shadow-sm";
        info.innerHTML = "<strong>Tahukah Anda?</strong> Traveloka telah tersedia di 6 negara Asia Tenggara!";
        extra.appendChild(info);
        this.remove();
    });
}

function toggleIcon() {
    const icon = document.getElementById('serviceIcon');
    if (icon) {
        if (icon.getAttribute('src').includes('a31f86375748f36fefefddcf342744fd')) {
            icon.setAttribute('src', 'https://d1785e74lyxkqq.cloudfront.net/_next/static/v2/3/30066544520786522c0989b5c3328e7e.png');
        } else {
            icon.setAttribute('src', 'https://d1785e74lyxkqq.cloudfront.net/_next/static/v2/a/a31f86375748f36fefefddcf342744fd.png');
        }
    }
}

const search = document.getElementById('searchInput');
if (search) {
    search.addEventListener('keyup', function() {
        let keyword = this.value.toLowerCase();
        let listItems = document.querySelectorAll('#newsList div');
        listItems.forEach(item => {
            let text = item.textContent.toLowerCase();
            item.style.display = text.includes(keyword) ? "block" : "none";
        });
    });
}

const travelForm = document.getElementById('contactForm');
if (travelForm) {
    travelForm.onsubmit = function(e) {
        e.preventDefault();
        const name = document.getElementById('inputName').value;
        const email = document.getElementById('inputEmail').value;
        const status = document.getElementById('formStatus');

        if (name === "" || email === "") {
            status.innerHTML = "<p class='text-danger fw-bold'>Mohon lengkapi semua data!</p>";
        } else {
            status.innerHTML = `<div class='alert alert-success border-0'>Terima kasih <b>${name}</b>, tim kami akan segera membalas ke <b>${email}</b>.</div>`;
            travelForm.reset();
        }
    };
}