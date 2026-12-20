
// ==========================================
// JAVASCRIPT APLIKASI SHOLATMU
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // 1. HAMBURGER MENU
    // ======================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const menuTerbuka = navLinks.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", menuTerbuka);
            menuToggle.textContent = menuTerbuka ? "✕" : "☰";

        });

        // Menutup menu setelah salah satu link dipilih
        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";

            });

        });
    }


    // ======================================
    // 2. ANIMASI SAAT SCROLL
    // ======================================

    const revealItems = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            function (entries, currentObserver) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        currentObserver.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealItems.forEach(function (item) {
            observer.observe(item);
        });

    } else {

        revealItems.forEach(function (item) {
            item.classList.add("is-visible");
        });

    }


    // ======================================
    // 3. FALLBACK GAMBAR
    // ======================================

    const images = document.querySelectorAll("img[data-fallback]");

    images.forEach(function (image) {

        image.addEventListener("error", function () {

            const fallbackText =
                image.dataset.fallback || "Gambar belum tersedia";

            const fallback = document.createElement("div");

            fallback.className = "image-fallback";
            fallback.textContent = fallbackText;

            fallback.setAttribute("role", "img");
            fallback.setAttribute("aria-label", fallbackText);

            image.replaceWith(fallback);

        });

        // Menangani gambar yang gagal dimuat sebelum event dipasang
        if (image.complete && image.naturalWidth === 0) {
            image.dispatchEvent(new Event("error"));
        }

    });


    // ======================================
    // 4. DATA MATERI PEMBELAJARAN
    // ======================================

    const lessons = {

        bab1: {
            title: "Bab 1 — Pengertian Sholat dan Hukum Dasar Sholat",

            summary:
                "Shalat merupakan ibadah kepada Allah Swt. yang dilakukan melalui ucapan dan gerakan tertentu, dimulai dengan takbiratul ihram dan diakhiri dengan salam. Shalat merupakan kewajiban bagi setiap muslim yang telah memenuhi syarat. Shalat lima waktu, yaitu Subuh, Zuhur, Asar, Magrib, dan Isya, wajib dilaksanakan sesuai ketentuan waktunya.",

            subtopics: [
                "1.1 Pengertian salat",
                "1.2 Hukum dasar sholat"
            ]
        },

        bab2: {
            title: "Bab 2 — Syarat Sah Sholat",

            summary:
                "Syarat sah shalat adalah ketentuan yang harus dipenuhi agar shalat dinyatakan sah. Syarat tersebut meliputi beragama Islam, mumayyiz, masuk waktu shalat, suci dari hadas dan najis, menutup aurat, serta menghadap kiblat. Kesucian dilakukan dengan berwudhu untuk menghilangkan hadas kecil dan mandi wajib untuk menghilangkan hadas besar. Selain itu, pakaian, badan, dan tempat shalat harus bersih dari najis.",

            subtopics: [
                "2.1 Pengertian syarat sah sholat",
                "2.2 Syarat sah sholat"
            ]
        },

        bab3: {
            title: "Bab 3 — Rukun Sholat",

            summary:
                "Rukun shalat adalah bagian pokok dalam pelaksanaan shalat yang harus dilakukan. Dalam materi ini terdapat 13 rukun shalat, mulai dari niat, takbiratul ihram, berdiri bagi yang mampu, membaca Al-Fatihah, rukuk, iktidal, sujud, duduk di antara dua sujud, hingga salam dan tertib. Rukun shalat dibedakan menjadi rukun qalbi (hati), qauli (ucapan), dan fi'li (perbuatan). Setiap rukun harus dilaksanakan sesuai urutannya.",

            subtopics: [
                "3.1 Pengertian rukun sholat",
                "3.2 13 rukun sholat"
            ]
        },

        bab4: {
            title: "Bab 4 — Tata Cara dan Bacaan Sholat",

            summary:
                "Tata cara shalat merupakan urutan gerakan yang dilakukan sejak takbiratul ihram hingga salam. Gerakan tersebut meliputi berdiri, rukuk, iktidal, sujud, duduk di antara dua sujud, tasyahud, dan salam. Shalat wajib memiliki jumlah rakaat yang berbeda, yaitu Subuh 2 rakaat, Zuhur 4 rakaat, Asar 4 rakaat, Magrib 3 rakaat, dan Isya 4 rakaat. Setiap gerakan perlu dilakukan dengan tertib dan tuma'ninah. Bacaan shalat meliputi doa iftitah, Al-Fatihah, surah pendek, bacaan rukuk, iktidal, sujud, duduk di antara dua sujud, tasyahud, shalawat Nabi, doa sebelum salam, dan salam.",

            subtopics: [
                "4.1 Urutan gerakan sholat",
                "4.2 Bacaan sholat"
            ]
        },

        bab5: {
            title: "Bab 5 — Hal-Hal yang Membatalkan Sholat",

            summary:
                "Pembatal shalat adalah hal-hal yang menyebabkan shalat menjadi tidak sah dan harus diulangi. Di antaranya berhadas, terkena najis yang tidak segera dibersihkan, berbicara dengan sengaja, banyak bergerak secara berturut-turut, makan dan minum, terbuka aurat, mengubah niat, membelakangi kiblat, tertawa terbahak-bahak, dan murtad. Sementara itu, batuk, bersin, menangis karena khusyuk, dan menggaruk sesekali tidak membatalkan shalat.",

            subtopics: [
                "5.1 Pengertian pembatal sholat",
                "5.2 Hal yang membatalkan sholat"
            ]
        }

    };


    // ======================================
    // 5. NAVIGASI HALAMAN BELAJAR
    // ======================================

    const lessonButtons = document.querySelectorAll(".lesson-link");

    const lessonTitle = document.getElementById("lessonTitle");
    const lessonSummary = document.getElementById("lessonSummary");
    const lessonSubtopics = document.getElementById("lessonSubtopics");


    // Fungsi untuk menampilkan materi
    function showLesson(key) {

        const lesson = lessons[key];

        if (!lessonTitle || !lessonSummary || !lessonSubtopics) {
            return;
        }

        if (!lesson) {
            return;
        }

        lessonTitle.textContent = lesson.title;
        lessonSummary.textContent = lesson.summary;

        // Menghapus daftar subbab sebelumnya
        lessonSubtopics.innerHTML = "";

        // Membuat daftar subbab baru
        lesson.subtopics.forEach(function (topic) {

            const item = document.createElement("li");

            item.textContent = topic;

            lessonSubtopics.appendChild(item);

        });

        // Memberikan tanda pada bab yang dipilih
        lessonButtons.forEach(function (button) {

            button.classList.toggle(
                "active",
                button.dataset.lesson === key
            );

        });

    }


    // Menjalankan navigasi setiap tombol bab
    lessonButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            showLesson(button.dataset.lesson);

        });

    });


    // Menampilkan Bab 1 ketika halaman pertama dibuka
    if (lessonTitle) {
        showLesson("bab1");
    }

});
