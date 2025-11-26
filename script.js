function goToWhatsApp() {
    const whatsappLink = "https://wa.me/6281331453487?text=Halo%20Bunga,%20saya%20tertarik%20dengan%20koleksi%20Anda%20dan%20ingin%20memesan.";
    
    // Membuka tautan WhatsApp di tab baru
    window.open(whatsappLink, '_blank');
}

document.addEventListener("DOMContentLoaded", function() {
        // Ambil elemen navbar Anda
        const navbar = document.querySelector('.navbar-container'); 
        
        // Fungsi yang akan dijalankan saat event scroll terjadi
        function checkScroll() {
            // Jika posisi scroll vertikal (scrollY) lebih dari 50 piksel,
            // tambahkan class 'scrolled'.
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                // Jika kembali ke atas (kurang dari 50 piksel), hapus class 'scrolled'.
                navbar.classList.remove('scrolled');
            }
        }

        // Jalankan fungsi checkScroll saat halaman dimuat
        checkScroll();
        
        // Tambahkan event listener agar fungsi dijalankan setiap kali di-scroll
        window.addEventListener('scroll', checkScroll);
    });

    document.addEventListener("DOMContentLoaded", function() {
        const navbar = document.querySelector('.navbar-container');
        let lastScrollY = window.scrollY; // Variabel untuk menyimpan posisi scroll sebelumnya
        
        // Fungsi untuk mengelola background dan visibilitas
        function handleScroll() {
            const currentScrollY = window.scrollY;

            // --- 1. Kelola Background (Munculkan Background Solid) ---
            if (currentScrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            // --- 2. Kelola Visibilitas (Sembunyi/Tampilkan) ---
            
            // Jika scroll ke BAWAH dan sudah melewati 200px dari atas: Sembunyikan navbar
            if (currentScrollY > lastScrollY && currentScrollY > 200) {
                navbar.classList.add('hidden');
            } 
            // Jika scroll ke ATAS atau posisi scroll kembali ke atas (kurang dari 200px): Tampilkan navbar
            else if (currentScrollY < lastScrollY) {
                navbar.classList.remove('hidden');
            }

            // Simpan posisi scroll saat ini untuk perbandingan selanjutnya
            lastScrollY = currentScrollY;
        }

        // Tambahkan event listener untuk menjalankan fungsi saat scroll
        window.addEventListener('scroll', handleScroll);
        
        // Jalankan sekali saat dimuat
        handleScroll();
    });

    document.addEventListener("DOMContentLoaded", function() {
    // ... (Kode JavaScript yang sudah ada untuk navbar dan card animasi) ...

    // --- Logic untuk Modal "Cerita Kami" ---
    const modal = document.getElementById("storyModal");
    const openBtn = document.getElementById("openStoryModal");
    const closeBtn = document.getElementsByClassName("close-button")[0];

    // Saat tombol "Baca Selengkapnya" diklik, tampilkan modal
    if (openBtn) { // Cek apakah tombol ada di halaman
        openBtn.onclick = function() {
            modal.style.display = "block";
            document.body.style.overflow = "hidden"; // Mencegah scroll body saat modal terbuka
        }
    }

    // Saat tombol 'x' diklik, sembunyikan modal
    if (closeBtn) {
        closeBtn.onclick = function() {
            modal.style.display = "none";
            document.body.style.overflow = "auto"; // Mengaktifkan scroll body kembali
        }
    }

    // Saat user mengklik area di luar modal, sembunyikan modal
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
            document.body.style.overflow = "auto";
        }
    }
});

document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. Fungsi Go To WhatsApp (WA) ---
    // Dipanggil oleh tombol 'Pesan Sekarang' di Navbar.
    window.goToWhatsApp = function() {
        const phoneNumber = '6281331453487'; // Ganti dengan nomor WA Anda
        const message = 'Halo Bunga, saya ingin memesan bunga segar. Bisakah saya dibantu?';
        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    };

    // --- 2. Navbar Cerdas (Hide/Show on Scroll) ---
    const mainNavbar = document.getElementById('mainNavbar');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

        if (currentScroll > lastScrollTop && currentScroll > mainNavbar.offsetHeight) {
            // Scroll ke bawah
            mainNavbar.style.transform = 'translateY(-100%)';
        } else {
            // Scroll ke atas
            mainNavbar.style.transform = 'translateY(0)';
        }
        lastScrollTop = currentScroll <= 0 ? 0 : currentScroll; // Untuk safari
    });


    // --- 3. Modal Pop-up (Baca Selengkapnya) ---
    const modal = document.getElementById('storyModal');
    const openBtn = document.getElementById('openStoryModal');
    const closeBtn = document.querySelector('.modal-content .close-button');

    if (openBtn && modal) {
        openBtn.addEventListener('click', function() {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Kunci scroll body
        });
    }

    if (closeBtn && modal) {
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto'; // Buka scroll body
        });
    }

    // Tutup saat klik di luar modal
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // --- 4. FAQ Accordion (Buka/Tutup Jawaban) ---
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', function() {
            const answer = item.querySelector('.faq-answer');
            const toggle = item.querySelector('.faq-toggle');

            // Tutup item yang aktif lain (Accordion)
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-answer').classList.remove('active');
                    otherItem.querySelector('.faq-toggle').textContent = '+';
                }
            });

            // Buka/tutup item saat ini
            item.classList.toggle('active');
            answer.classList.toggle('active');
            
            if (item.classList.contains('active')) {
                toggle.textContent = '×';
            } else {
                toggle.textContent = '+';
            }
        });
    });


    // --- 5. Tabs (Mengapa Kami) ---
    const tabButtons = document.querySelectorAll('.tab-item');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');

            // Hapus kelas 'active' dari semua tombol dan konten
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Tambahkan kelas 'active' ke tombol yang diklik
            this.classList.add('active');

            // Tampilkan konten yang sesuai
            const targetContent = document.querySelector(`.tab-content[data-content="${tabId}"]`);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
});

// --- 6. Testimonial Slider ---
    const testimonialCardsContainer = document.querySelector('.testimonial-cards-container');
    const prevTestimonialBtn = document.getElementById('prevTestimonial');
    const nextTestimonialBtn = document.getElementById('nextTestimonial');

    if (testimonialCardsContainer && prevTestimonialBtn && nextTestimonialBtn) {
        // Mendapatkan lebar satu card (termasuk margin)
        const cardWidth = document.querySelector('.testimonial-card').offsetWidth + 30; // 30px untuk margin 15px kiri + 15px kanan

        nextTestimonialBtn.addEventListener('click', function() {
            testimonialCardsContainer.scrollBy({
                left: cardWidth, // Geser sejauh lebar satu card
                behavior: 'smooth'
            });
        });

        prevTestimonialBtn.addEventListener('click', function() {
            testimonialCardsContainer.scrollBy({
                left: -cardWidth, // Geser ke kiri
                behavior: 'smooth'
            });
        });
    }