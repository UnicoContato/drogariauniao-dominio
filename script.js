document.addEventListener('DOMContentLoaded', () => {
    // Header Logic
    const header = document.getElementById('header');
    const headerContainer = header.querySelector('div > div'); // The glass nav inside
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        // Hide/Show logic
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            header.style.transform = 'translateY(-150%)';
        } else {
            header.style.transform = 'translateY(0)';
        }

        // Compact/Expand logic
        if (currentScrollY > 50) {
            headerContainer.classList.add('py-2', 'px-4');
            headerContainer.classList.remove('py-3', 'px-6');
        } else {
            headerContainer.classList.remove('py-2', 'px-4');
            headerContainer.classList.add('py-3', 'px-6');
        }

        lastScrollY = currentScrollY;
    });

    // Mobile Menu
    const menuBtn = document.getElementById('menu-btn');
    const closeMenu = document.getElementById('close-menu');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    function toggleMenu() {
        mobileMenu.classList.toggle('translate-x-full');
        document.body.classList.toggle('overflow-hidden');
    }

    menuBtn.addEventListener('click', toggleMenu);
    closeMenu.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            toggleMenu();
        });
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // Privacy Modal
    const privacyBtn = document.getElementById('privacy-btn');
    const privacyModal = document.getElementById('privacy-modal');
    const closeModal = document.getElementById('close-modal');
    const closeModalBottom = document.getElementById('close-modal-btn');
    const modalBackdrop = document.getElementById('modal-backdrop');
    const modalContent = document.getElementById('modal-content');

    function openModal() {
        privacyModal.classList.remove('hidden');
        setTimeout(() => {
            modalBackdrop.classList.remove('opacity-0');
            modalContent.classList.remove('opacity-0', 'scale-95');
            modalContent.classList.add('opacity-100', 'scale-100');
        }, 10);
        document.body.style.overflow = 'hidden';
    }

    function closeModalFunc() {
        modalBackdrop.classList.add('opacity-0');
        modalContent.classList.remove('opacity-100', 'scale-100');
        modalContent.classList.add('opacity-0', 'scale-95');
        
        setTimeout(() => {
            privacyModal.classList.add('hidden');
            document.body.style.overflow = '';
        }, 300);
    }

    privacyBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal();
    });

    closeModal.addEventListener('click', closeModalFunc);
    if(closeModalBottom) closeModalBottom.addEventListener('click', closeModalFunc);
    modalBackdrop.addEventListener('click', closeModalFunc);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !privacyModal.classList.contains('hidden')) {
            closeModalFunc();
        }
    });
});