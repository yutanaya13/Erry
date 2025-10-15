// =================================================================================
// === KONTROL UTAMA & PENGATURAN KONTEN ===
// =================================================================================
const AppConfig = {
    whatsAppNumber: '6281234567890',
    typingTexts: ["Editor.", "Penjelajah.", "Penjual Barang Unik."],
    musicPlaylists: [
        { id: 'playlist1', nameKey: 'musik_playlist1_name', embedCode: '<iframe style="border-radius:12px" src="https://open.spotify.com/embed/playlist/292W0wyPIZ8KYpHHMZZXsU?si=uMLhCcXWSNSSHf82imjrwA" width="100%" height="152" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>' },
        { id: 'playlist2', nameKey: 'musik_playlist2_name', embedCode: '<iframe style="border-radius:12px" src="https://open.spotify.com/embed/playlist/1D5FRSMc9uKgysoQzEw5uF?si=FXD4U-TWRbWQHbhXYVj-_w" width="100%" height="152" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>' },
        { id: 'playlist3', nameKey: 'musik_playlist3_name', embedCode: '<iframe style="border-radius:12px" src="https://open.spotify.com/embed/playlist/37i9dQZF1DXa2EiKmMLhFD?si=ckA0MdC2TQS9OCSqCXMgFg" width="100%" height="152" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>' },
        { id: 'playlist4', nameKey: 'musik_playlist4_name', embedCode: '<iframe style="border-radius:12px" src="https://open.spotify.com/embed/playlist/5YhjEIWz3B8QGIeJFrV9wN?si=FQTUH0yoRl6Wqny_1O4kNA" width="100%" height="152" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>' }
    ],
    products: [
        {
            "id": 1, "category": "alkohol", "details": {
                "title": "Arak Bali",
                "imageCard": "gambar/arak2.jpg",
                "imageModal": "gambar/arak1.jpeg",
                "description": "Sebuah Arak dari bali karangasem ini original dengan sentuhan rasa hanggat yang khas bali."
            }
        },
        {
            "id": 2, "category": "komputer", "details": {
                "title": "Keyboard Mekanikal RGB",
                "imageCard": "gambar/keybod.jpg",
                "imageModal": "gambar/keybod-model.jpg",
                "description": "Keyboard mekanikal dengan switch biru yang clicky, dilengkapi dengan pencahayaan RGB yang dapat dikustomisasi."
            }
        },
        {
            "id": 3, "category": "alkohol", "details": {
                "title": "Arak Bali",
                "imageCard": "gambar/arakbali2.jpg",
                "imageModal": "gambar/arakbali1.webp",
                "description": "Sebuah Arak dari bali karangasem ini original dengan sentuhan rasa hanggat yang khas bali arak ini versi tertinggi di keles/kadar akoholnya."
            }
        }
    ],
    translations: {
        id: {
            nav_toko: "Toko", nav_musik: "Musik", nav_kontak: "Kontak",
            // PERBAIKAN: Memastikan nama 'Erry' ada di sini
            greeting_morning: "Selamat Pagi", 
            greeting_afternoon: "Selamat Siang", 
            greeting_evening: "Selamat Sore", 
            greeting_night: "Selamat Malam",
            header_intro: "Saya seorang",
            toko_title: "Koleksi Saya", toko_search_placeholder: "Cari produk...",
            musik_title: "Pilih Musik Favoritmu", musik_pilih_prompt: "Pilih playlist untuk memulai.",
            musik_playlist1_name: "Santai", musik_playlist2_name: "Semangat", musik_playlist3_name: "Top Hits", musik_playlist4_name: "Galau",
            kontak_title: "Hubungi Saya", kontak_nama_placeholder: "Nama Anda", kontak_email_placeholder: "Email Anda", kontak_pesan_placeholder: "Pesan Anda",
            kontak_kirim_btn: "Kirim Pesan", kontak_mengirim_btn: "Mengirim...", form_success_msg: "Pesan berhasil terkirim!",
            modal_pesan_btn: "Tanya via WhatsApp",
            category_all: "Semua", category_alkohol: "Alkohol", category_komputer: "Komputer",
            empty_products: "Tidak ada produk yang cocok.",
            detail_button: "Lihat Detail",
            cookie_text: "Situs ini menggunakan penyimpanan lokal untuk meningkatkan pengalaman Anda.", cookie_accept_btn: "Mengerti",
            checkout_message_header: "Halo, saya tertarik dengan produk:"
        },
        en: {
            nav_toko: "Store", nav_musik: "Music", nav_kontak: "Contact",
            // PERBAIKAN: Memastikan nama 'Erry' ada di sini (versi Inggris)
            greeting_morning: "Good Morning", 
            greeting_afternoon: "Good Afternoon", 
            greeting_evening: "Good Evening", 
            greeting_night: "Good Night",
            header_intro: "I am a",
            toko_title: "My Collection", toko_search_placeholder: "Search for products...",
            musik_title: "Choose Your Music", musik_pilih_prompt: "Select a playlist to start.",
            musik_playlist1_name: "Chill", musik_playlist2_name: "Energy", musik_playlist3_name: "Top Hits", musik_playlist4_name: "Sad Vibes",
            kontak_title: "Contact Me", kontak_nama_placeholder: "Your Name", kontak_email_placeholder: "Your Email", kontak_pesan_placeholder: "Your Message",
            kontak_kirim_btn: "Send Message", kontak_mengirim_btn: "Sending...", form_success_msg: "Message sent successfully!",
            modal_pesan_btn: "Ask via WhatsApp",
            category_all: "All", category_alkohol: "Alcohol", category_komputer: "Computer",
            empty_products: "No matching products found.",
            detail_button: "View Details",
            cookie_text: "This site uses local storage to enhance your experience.", cookie_accept_btn: "Got it",
            checkout_message_header: "Hello, I am interested in this product:"
        }
    }
};

// =================================================================================
// === MESIN APLIKASI (Tidak perlu diubah) ===
// =================================================================================
document.addEventListener('DOMContentLoaded', () => {
    
    const state = {
        lang: localStorage.getItem('language') || 'id',
        darkMode: localStorage.getItem('darkMode') === 'enabled',
        activeCategory: 'all',
        searchTerm: '',
        products: AppConfig.products,
        get filteredProducts() {
            let products = this.products;
            if (this.activeCategory !== 'all') products = products.filter(p => p.category === this.activeCategory);
            if (this.searchTerm) products = products.filter(p => p.details.title.toLowerCase().includes(this.searchTerm.toLowerCase()));
            return products;
        }
    };

    const DOMElements = {
        preloader: document.getElementById('preloader'),
        darkModeToggle: document.getElementById('dark-mode-toggle'),
        langSwitcher: document.querySelector('.lang-switcher'),
        productGrid: document.getElementById('product-grid'),
        categoryFilters: document.getElementById('category-filters'),
        searchBar: document.getElementById('search-bar'),
        scrollTopBtn: document.getElementById('scrollTopBtn'),
        greetingHeader: document.getElementById('greeting-header'),
        productModal: document.getElementById('product-modal'),
        contactForm: document.getElementById('contact-form'),
        musicControls: document.getElementById('music-controls'),
        musicPlayerContainer: document.getElementById('music-player-container'),
        audioVisualizer: document.querySelector('.audio-visualizer'),
        navLinks: document.querySelectorAll('.nav-link'),
        sections: document.querySelectorAll('header, section[id]'),
        cookieBanner: document.getElementById('cookie-banner'),
        cookieAcceptBtn: document.getElementById('cookie-accept-btn')
    };
    
    const render = {
        theme: () => {
            document.body.classList.toggle('dark-mode', state.darkMode);
            DOMElements.darkModeToggle.checked = state.darkMode;
        },
        language: () => {
            const lang = state.lang;
            document.documentElement.lang = lang;
            const hour = new Date().getHours();
            let greetingKey = 'greeting_night';
            if (hour >= 5 && hour < 12) greetingKey = 'greeting_morning';
            else if (hour >= 12 && hour < 15) greetingKey = 'greeting_afternoon';
            else if (hour >= 15 && hour < 19) greetingKey = 'greeting_evening';
            DOMElements.greetingHeader.innerText = AppConfig.translations[lang][greetingKey];

            document.querySelectorAll('[data-key]').forEach(el => {
                if (el.dataset.key) el.innerText = AppConfig.translations[lang][el.dataset.key] || el.innerText;
            });
            document.querySelectorAll('[data-key-placeholder]').forEach(el => {
                if (el.dataset.keyPlaceholder) el.placeholder = AppConfig.translations[lang][el.dataset.keyPlaceholder] || el.placeholder;
            });
            document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.lang === lang));
        },
        products: () => {
            const grid = DOMElements.productGrid;
            grid.innerHTML = '';
            const productsToRender = state.filteredProducts;
            if (productsToRender.length === 0) {
                grid.innerHTML = `<div class="empty-state"><i class="fas fa-box-open"></i><p>${AppConfig.translations[state.lang].empty_products}</p></div>`;
                return;
            }
            productsToRender.forEach(product => {
                const card = document.createElement('div'); card.className = 'product-card'; card.dataset.productId = product.id;
                card.innerHTML = `
                    <img src="${product.details.imageCard}" alt="${product.details.title}" loading="lazy">
                    <h3>${product.details.title}</h3>
                    <button class="detail-button">${AppConfig.translations[state.lang].detail_button}</button>
                `;
                grid.appendChild(card);
            });
        },
        categoryFilters: () => {
            const container = DOMElements.categoryFilters; container.innerHTML = '';
            const categories = ['all', ...new Set(state.products.map(p => p.category))];
            categories.forEach(category => {
                const btn = document.createElement('button'); btn.className = 'filter-btn'; btn.dataset.category = category;
                btn.innerText = AppConfig.translations[state.lang][`category_${category}`] || category;
                btn.classList.toggle('active', category === state.activeCategory);
                container.appendChild(btn);
            });
        },
        musicControls: () => {
             const container = DOMElements.musicControls; container.innerHTML = '';
            AppConfig.musicPlaylists.forEach(playlist => {
                const btn = document.createElement('button');
                btn.dataset.playlistId = playlist.id;
                btn.innerText = AppConfig.translations[state.lang][playlist.nameKey] || playlist.id;
                container.appendChild(btn);
            });
        },
        all: () => {
            render.theme(); render.language(); render.categoryFilters();
            render.products(); render.musicControls();
        }
    };
    
    const actions = {
        playMusic: (playlistId) => {
            const playlist = AppConfig.musicPlaylists.find(p => p.id === playlistId);
            if(playlist) {
                DOMElements.audioVisualizer.classList.add('active');
                DOMElements.musicPlayerContainer.innerHTML = playlist.embedCode;
                DOMElements.musicControls.querySelectorAll('button').forEach(btn => {
                    btn.classList.toggle('active', btn.dataset.playlistId === playlistId);
                });
                localStorage.setItem('lastPlayedPlaylist', playlistId);
            }
        },
        toggleTheme: () => {
            state.darkMode = !state.darkMode;
            localStorage.setItem('darkMode', state.darkMode ? 'enabled' : 'disabled');
            render.theme();
        },
        setLanguage: (lang) => {
            state.lang = lang;
            localStorage.setItem('language', lang);
            render.all();
        },
        updateFilter: (key, value) => {
            state[key] = value;
            if(key === 'activeCategory') {
                const url = new URL(window.location);
                url.hash = value === 'all' ? '' : `category=${value}`;
                history.pushState({}, '', url);
            }
            render.products();
            if(key === 'activeCategory') render.categoryFilters();
        },
        openModal: (productId) => {
            const product = state.products.find(p => p.id == productId);
            if (!product) return;
            
            const { title, imageModal, description } = product.details;
            DOMElements.productModal.querySelector('#modal-title').innerText = title;
            DOMElements.productModal.querySelector('#modal-price').innerText = ''; 
            DOMElements.productModal.querySelector('#modal-desc').innerText = description;
            DOMElements.productModal.querySelector('#modal-img').src = imageModal;
            
            const waText = encodeURIComponent(`${AppConfig.translations[state.lang].checkout_message_header}\n- ${title}`);
            DOMElements.productModal.querySelector('#modal-wa-link').href = `https://wa.me/${AppConfig.whatsAppNumber}?text=${waText}`;

            DOMElements.productModal.style.display = 'block';
        }
    };

    function init() {
        window.addEventListener('load', () => DOMElements.preloader.classList.add('hidden'));
        
        const hashCategory = window.location.hash.replace('#category=', '');
        if (state.products.some(p => p.category === hashCategory)) {
            state.activeCategory = hashCategory;
        }
        
        render.all();
        
        new Typed('#typing-text', { strings: AppConfig.typingTexts, typeSpeed: 70, backSpeed: 40, loop: true });

        // Event Listeners
        DOMElements.darkModeToggle.addEventListener('change', actions.toggleTheme);
        DOMElements.langSwitcher.addEventListener('click', e => e.target.closest('[data-lang]') && actions.setLanguage(e.target.closest('[data-lang]').dataset.lang));
        DOMElements.searchBar.addEventListener('input', e => actions.updateFilter('searchTerm', e.target.value));
        DOMElements.categoryFilters.addEventListener('click', e => e.target.closest('[data-category]') && actions.updateFilter('activeCategory', e.target.closest('[data-category]').dataset.category));
        
        DOMElements.productGrid.addEventListener('click', e => {
            const card = e.target.closest('.product-card');
            if (card) {
                actions.openModal(card.dataset.productId);
            }
        });
        
        DOMElements.musicControls.addEventListener('click', e => e.target.closest('button') && actions.playMusic(e.target.closest('button').dataset.playlistId));
        
        DOMElements.productModal.addEventListener('click', e => (e.target.matches('.modal') || e.target.matches('.close-button')) && (DOMElements.productModal.style.display = 'none'));
        
        window.addEventListener('scroll', () => {
            DOMElements.scrollTopBtn.style.display = (window.scrollY > 200) ? 'block' : 'none';
        });
        
        DOMElements.productGrid.addEventListener('mousemove', e => {
            const card = e.target.closest('.product-card');
            if (card) {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);
            }
        });

        const lastPlayedPlaylist = localStorage.getItem('lastPlayedPlaylist');
        if (lastPlayedPlaylist) actions.playMusic(lastPlayedPlaylist);
        
        const profilePic = document.getElementById('profilePic');
        const profileUpload = document.getElementById('profile-upload');
        const savedImage = localStorage.getItem('profileImage');
        if(savedImage) profilePic.src = savedImage;
        profileUpload.addEventListener('change', function() {
            if (this.files && this.files[0]) {
                const reader = new FileReader();
                reader.onload = e => {
                    profilePic.src = e.target.result;
                    localStorage.setItem('profileImage', e.target.result);
                }
                reader.readAsDataURL(this.files[0]);
            }
        });

        DOMElements.contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const form = e.target;
            const status = form.querySelector('#form-status');
            const button = form.querySelector('.submit-button');
            const data = new FormData(form);

            button.classList.add('sending'); button.disabled = true;
            status.textContent = AppConfig.translations[state.lang].kontak_mengirim_btn; status.className = '';

            try {
                const response = await fetch(form.action, {
                    method: form.method, body: data, headers: { 'Accept': 'application/json' }
                });
                if (response.ok) {
                    status.textContent = AppConfig.translations[state.lang].form_success_msg;
                    status.className = 'success';
                    form.reset();
                } else {
                    throw new Error('Network response was not ok.');
                }
            } catch (error) {
                console.error('Form submission error:', error);
                status.textContent = "Oops! Ada masalah saat mengirim pesan.";
                status.className = 'error';
            } finally {
                button.classList.remove('sending'); button.disabled = false;
                setTimeout(() => { status.textContent = ''; status.className = ''; }, 5000);
            }
        });

        if (!localStorage.getItem('cookie_consent')) {
            setTimeout(() => DOMElements.cookieBanner.classList.add('visible'), 2000);
        }
        DOMElements.cookieAcceptBtn.addEventListener('click', () => {
            DOMElements.cookieBanner.classList.remove('visible');
            localStorage.setItem('cookie_consent', 'true');
        });

        const observerOptions = { root: null, rootMargin: '-40% 0px -60% 0px', threshold: 0 };
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const sectionId = entry.target.id;
                    DOMElements.navLinks.forEach(link => {
                        link.classList.toggle('active', link.dataset.section === sectionId);
                    });
                }
            });
        }, observerOptions);
        DOMElements.sections.forEach(section => { if(section.id) sectionObserver.observe(section); });
    }

    init();
});