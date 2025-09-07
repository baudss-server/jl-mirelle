/**
 * FINAL SCRIPT FOR MIRELLE AESTHETIC CLINIC
 * Version: 6.1 (Sidebar Fix)
 * Description: Fixes the sidebar close button functionality and adds overlay closing.
 */

// =========================================================================
// ### SETUP FUNCTIONS ###
// =========================================================================

/**
 * Handles the mobile sidebar toggle functionality.
 */
function setupSidebar() {
    const menuToggle = document.getElementById('menu-toggle');
    const closeMenuBtn = document.getElementById('close-menu'); // Kinuha ang close button
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay'); // Kinuha ang overlay
    const body = document.body;

    if (!menuToggle || !sidebar || !closeMenuBtn || !overlay) return; // Exit if elements don't exist

    function closeSidebar() {
        if (body.classList.contains('sidebar-open')) {
            body.classList.remove('sidebar-open');
        }
    }

    // Event listener para buksan ang sidebar
    menuToggle.addEventListener('click', function(event) {
        event.stopPropagation();
        body.classList.toggle('sidebar-open');
    });
    
    // ### ITO ANG DINAGDAG ###
    // Event listener para isara ang sidebar gamit ang close button
    closeMenuBtn.addEventListener('click', closeSidebar);

    // Event listener para isara ang sidebar kapag na-click ang overlay
    overlay.addEventListener('click', closeSidebar);

    // Event listener para isara ang sidebar kapag na-click ang isang link
    const sidebarLinks = sidebar.querySelectorAll('a');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', closeSidebar);
    });
}

/**
 * Initializes all Swiper.js carousels on the page.
 */
function setupSwipers() {
    // Continuous scroll for products
    new Swiper('.products-swiper', {
        loop: true,
        allowTouchMove: false,
        slidesPerView: 2,
        autoplay: {
            delay: 0, // 0 delay for seamless continuous scroll
            disableOnInteraction: false
        },
        speed: 5000,
        spaceBetween: 20,
        breakpoints: {
            640: { slidesPerView: 3, spaceBetween: 20 },
            768: { slidesPerView: 4, spaceBetween: 30 },
            1024: { slidesPerView: 6, spaceBetween: 30 },
        }
    });

    // Dynamic content for announcements slider
    const announcementsData = [
      { title: "Brows and Lashes", image: "assets/images/eyelash.png", caption: "Book your slot now!", buttonText: "Learn More" },
      { title: "Now Offering!!!", image: "assets/images/removal.png", caption: "", buttonText: "View Service" },
      { title: "Welcome to Mirelle Aesthetic Clinic!", image: "assets/images/clinic.png", caption: "Your new haven for beauty and wellness located at Camias, San Miguel, Bulacan. We are open daily from 10 AM to 7 PM.", buttonText: "Contact Us" }
    ];
    const announcementsWrapper = document.querySelector('.announcements-swiper .swiper-wrapper');
    if (announcementsWrapper) {
        announcementsWrapper.innerHTML = '';
        announcementsData.forEach(announcement => {
            const slideHTML = `<div class="swiper-slide"><div class="text-center"><h3 class="font-sans font-semibold text-[#4D4242] text-2xl md:text-3xl mb-6">${announcement.title}</h3><img src="${announcement.image}" alt="${announcement.title}" class="rounded-lg mb-6 w-full h-auto aspect-video object-cover"><p class="font-sans text-gray-600 text-lg mb-8">${announcement.caption}</p><a href="#" class="inline-block bg-[#4D4242] text-white font-normal py-3 px-8 rounded-full hover:opacity-90 transition-opacity duration-300">${announcement.buttonText}</a></div></div>`;
            announcementsWrapper.innerHTML += slideHTML;
        });
    }
    new Swiper('.announcements-swiper', {
        loop: true,
        autoplay: { delay: 5000, disableOnInteraction: false },
        pagination: { el: '.swiper-pagination', clickable: true },
        navigation: { nextEl: '#announcements .swiper-button-next', prevEl: '#announcements .swiper-button-prev' },
    });

    // Standard testimonials slider
    new Swiper('.testimonials-swiper', {
        loop: true,
        navigation: { nextEl: '#testimonials .swiper-button-next', prevEl: '#testimonials .swiper-button-prev' },
        breakpoints: {
            320: { slidesPerView: 1, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 30 },
            1024: { slidesPerView: 3, spaceBetween: 30 },
        }
    });
}

/**
 * Handles all interactive elements that do not depend on image loading.
 */
function setupInteractions() {
    const testimonialsSwiper = document.querySelector('.testimonials-swiper')?.swiper;

    // ====== SERVICES FILTERING ======
    const filterContainer = document.querySelector('#service-filters');
    if (filterContainer) {
        const serviceCards = document.querySelectorAll('#service-list .service-card');
        filterContainer.addEventListener('click', (event) => {
            if (event.target.classList.contains('glass-btn')) {
                filterContainer.querySelector('.active').classList.remove('active');
                event.target.classList.add('active');
                const filterValue = event.target.getAttribute('data-filter');
                serviceCards.forEach(card => {
                    const cardCategory = card.getAttribute('data-category');
                    if (filterValue === 'all' || filterValue === cardCategory) {
                        card.style.display = 'flex';
                    } else {
                        card.style.display = 'none';
                    }
                });
            }
        });
    }

    // ====== PRODUCT MODAL LOGIC ======
    const productDetails = {
        "Glutathione Soap": { image: "https://i.imgur.com/gBS2G1E.jpeg", description: "A premium soap that helps lighten skin and reduce dark spots for a radiant glow.", price: "₱150.00" },
        "Rejuvenating Set": { image: "https://i.imgur.com/fL3YRCL.jpeg", description: "A complete set to renew and exfoliate your skin, revealing a younger, fresher look.", price: "₱350.00" },
        "Vitamin C Serum": { image: "https://i.imgur.com/Gz5d9da.jpeg", description: "A powerful antioxidant serum that brightens skin, reduces fine lines, and protects from damage.", price: "₱450.00" },
        "Collagen Cream": { image: "https://i.imgur.com/mJHYc8G.jpeg", description: "Nourishes and firms the skin, improving elasticity.", price: "₱400.00" },
        "Hydrating Mist": { image: "https://i.imgur.com/S2dE4h3.jpeg", description: "Instantly refreshes and hydrates the skin anytime, anywhere.", price: "₱250.00" },
        "Sunscreen Gel": { image: "https://i.imgur.com/W2k3g5a.jpeg", description: "Provides broad-spectrum SPF50 protection with a lightweight, non-greasy formula.", price: "₱300.00" }
    };
    const productModal = document.getElementById('productModal');
    if (productModal) {
        const closeModalBtn = document.getElementById('closeModal');
        const allProductCards = document.querySelectorAll('.product-card');
        allProductCards.forEach(card => {
            card.style.cursor = 'pointer';
            card.addEventListener('click', () => {
                const productName = card.getAttribute('data-product');
                const details = productDetails[productName];
                if (details) {
                    document.getElementById('modalProductImage').src = details.image;
                    document.getElementById('modalProductName').innerText = productName;
                    document.getElementById('modalProductDesc').innerText = details.description;
                    document.getElementById('modalProductPrice').innerText = details.price;
                    productModal.classList.remove('hidden');
                }
            });
        });
        function hideModal() { productModal.classList.add('hidden'); }
        closeModalBtn.addEventListener('click', hideModal);
        productModal.addEventListener('click', (event) => { if (event.target === productModal) { hideModal(); } });
    }

    // ========== RATING FORM LOGIC (WITH SWEETALERT2) ==========
    const reviewForm = document.getElementById('review-form');
    if (reviewForm) {
        const stars = document.querySelectorAll('#star-rating-container .star');
        const ratingValueInput = document.getElementById('rating-value');
        
        stars.forEach(star => {
            star.addEventListener('mouseover', function() { resetStars(); highlightStars(this.getAttribute('data-value')); });
            star.addEventListener('mouseout', function() { resetStars(); if (ratingValueInput.value > 0) { highlightStars(ratingValueInput.value); } });
            star.addEventListener('click', function() { ratingValueInput.value = this.getAttribute('data-value'); highlightStars(ratingValueInput.value, true); });
        });
        
        function resetStars() { stars.forEach(star => { star.classList.remove('hovered', 'selected'); }); }
        
        function highlightStars(value, isSelected = false) { for (let i = 0; i < value; i++) { stars[i].classList.add(isSelected ? 'selected' : 'hovered'); } }
        
        reviewForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const rating = ratingValueInput.value;
            const name = document.getElementById('reviewer-name').value;
            const message = document.getElementById('reviewer-message').value;

            if (rating === '0' || !name.trim() || !message.trim()) {
                Swal.fire({
                    title: 'Oops...',
                    text: 'Please complete all fields, including the star rating.',
                    icon: 'warning',
                    confirmButtonText: 'OK'
                });
                return; 
            }

            function createStarsHTML(count) {
                let starsHTML = '';
                const starSVG = `<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>`;
                for (let i = 0; i < count; i++) { starsHTML += starSVG; }
                return starsHTML;
            }
            
            const newTestimonialHTML = `<div class="swiper-slide"><div class="testimonial-card"><div class="flex items-center mb-4"><img class="w-14 h-14 rounded-full object-cover mr-4" src="https://i.imgur.com/6VBx3io.png" alt="Avatar"><div><p class="font-semibold text-gray-800">${name}</p><div class="flex items-center text-yellow-500">${createStarsHTML(rating)}</div></div></div><p class="text-gray-600 italic flex-grow">"${message}"</p></div></div>`;
            
            if (testimonialsSwiper) {
                testimonialsSwiper.appendSlide(newTestimonialHTML);
                testimonialsSwiper.update();
                testimonialsSwiper.slideTo(testimonialsSwiper.slides.length - 1);
            }
            
            Swal.fire({
                title: "Thank you for your review!",
                text: "Your feedback helps us grow!",
                icon: 'success',
                showClass: { popup: 'animate__animated animate__fadeInUp animate__faster' },
                hideClass: { popup: 'animate__animated animate__fadeOutDown animate__faster' }
            });

            reviewForm.reset();
            ratingValueInput.value = '0';
            resetStars();
        });
    }
}

/**
 * Sets up all GSAP ScrollTrigger animations using the CSS-first approach.
 */
function setupAnimations() {
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray('.gsap-anim').forEach(element => {
        gsap.to(element, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: element,
                start: 'top 90%',
                toggleActions: 'play reverse play reverse',
            }
        });
    });
}


// =========================================================================
// ### SCRIPT EXECUTION ###
// =========================================================================

document.addEventListener('DOMContentLoaded', function() {
    setupSidebar();
    setupSwipers();
    setupInteractions();
});

window.addEventListener('load', function() {
    setupAnimations();
});