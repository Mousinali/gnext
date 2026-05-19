$(document).ready(function () {
    // Mobile Menu Toggle Logic
    const $mobileMenuBtn = $('#mobile-menu-btn');
    const $closeMenuBtn = $('#close-menu-btn');
    const $mobileMenu = $('#mobile-menu');
    const $mobileMenuOverlay = $('#mobile-menu-overlay');

    function openMenu() {
        // Show overlay (display: block)
        $mobileMenuOverlay.removeClass('hidden');
        
        // Use a small timeout to allow display change to register before triggering transitions
        setTimeout(() => {
            $mobileMenuOverlay.removeClass('opacity-0');
            $mobileMenu.removeClass('translate-x-full');
        }, 10);
        
        // Prevent background scrolling
        $('body').addClass('overflow-hidden');
    }

    function closeMenu() {
        // Trigger reverse transitions
        $mobileMenuOverlay.addClass('opacity-0');
        $mobileMenu.addClass('translate-x-full');
        
        // Restore background scrolling
        $('body').removeClass('overflow-hidden');
        
        // Wait for transition duration before hiding overlay (display: none)
        setTimeout(() => {
            $mobileMenuOverlay.addClass('hidden');
        }, 300);
    }

    // Event Listeners
    $mobileMenuBtn.on('click', openMenu);
    $closeMenuBtn.on('click', closeMenu);
    $mobileMenuOverlay.on('click', closeMenu);

    // Colleges Slick Slider
    if ($('.college-slider').length) {
        $('.college-slider').slick({
            slidesToShow: 4,
            slidesToScroll: 1,
            infinite: true,
            autoplay: false,
            dots: false,
            arrows: true,
            prevArrow: '.college-prev',
            nextArrow: '.college-next',
            responsive: [
                {
                    breakpoint: 1200,
                    settings: {
                        slidesToShow: 3,
                    }
                },
                {
                    breakpoint: 992,
                    settings: {
                        slidesToShow: 2,
                    }
                },
                {
                    breakpoint: 640,
                    settings: {
                        slidesToShow: 1,
                    }
                }
            ]
        });
    }

    // Testimonials Slider with Filter Logic
    if ($('.testi-slider').length) {
        var $testiSlider = $('.testi-slider');
        
        $testiSlider.slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            infinite: true,
            autoplay: false,
            dots: true,
            arrows: true,
            prevArrow: '.testi-prev',
            nextArrow: '.testi-next',
            fade: true,
            cssEase: 'linear'
        });

        // Initial Filter to show only Students
        $testiSlider.slick('slickFilter', '.testi-item[data-type="students"]');

        // Toggle Buttons Logic
        $('.testi-toggle-btn').on('click', function() {
            var target = $(this).data('target');
            
            // Update Active Classes
            $('.testi-toggle-btn').removeClass('active bg-secondary text-white shadow-sm').addClass('text-gray-500');
            $(this).removeClass('text-gray-500').addClass('active bg-secondary text-white shadow-sm');
            
            // Re-filter Slider
            $testiSlider.slick('slickUnfilter');
            $testiSlider.slick('slickFilter', '.testi-item[data-type="' + target + '"]');
            $testiSlider.slick('slickGoTo', 0);
        });
    }

    // FAQ Accordion Toggle Logic
    $('.faq-toggle').on('click', function () {
        const $item = $(this).closest('.faq-item');
        const $content = $item.find('.faq-content');
        const $toggleBtn = $(this);
        const isActive = $toggleBtn.attr('data-active') === 'true';

        if (isActive) {
            // Collapse current item
            $content.css('max-height', '0');
            $toggleBtn.attr('data-active', 'false')
                     .removeClass('bg-secondary text-white')
                     .addClass('bg-white text-gray-800');
            $toggleBtn.find('.ri-chevron-up-line').removeClass('ri-chevron-up-line').addClass('ri-chevron-down-line');
            $toggleBtn.find('.w-8.h-8').removeClass('bg-white/10').addClass('bg-[#F0F4FF]');
            $toggleBtn.find('.ri-question-line').removeClass('text-white').addClass('text-secondary');
            $item.removeClass('shadow-sm').addClass('shadow-[0_4px_12px_rgba(0,0,0,0.01)]');
        } else {
            // Collapse any open items first
            $('.faq-toggle[data-active="true"]').each(function () {
                const $openToggle = $(this);
                const $openItem = $openToggle.closest('.faq-item');
                const $openContent = $openItem.find('.faq-content');

                $openContent.css('max-height', '0');
                $openToggle.attr('data-active', 'false')
                           .removeClass('bg-secondary text-white')
                           .addClass('bg-white text-gray-800');
                $openToggle.find('.ri-chevron-up-line').removeClass('ri-chevron-up-line').addClass('ri-chevron-down-line');
                $openToggle.find('.w-8.h-8').removeClass('bg-white/10').addClass('bg-[#F0F4FF]');
                $openToggle.find('.ri-question-line').removeClass('text-white').addClass('text-secondary');
                $openItem.removeClass('shadow-sm').addClass('shadow-[0_4px_12px_rgba(0,0,0,0.01)]');
            });

            // Expand clicked item
            $content.css('max-height', $content.prop('scrollHeight') + 'px');
            $toggleBtn.attr('data-active', 'true')
                     .removeClass('bg-white text-gray-800')
                     .addClass('bg-secondary text-white');
            $toggleBtn.find('.ri-chevron-down-line').removeClass('ri-chevron-down-line').addClass('ri-chevron-up-line');
            $toggleBtn.find('.w-8.h-8').removeClass('bg-[#F0F4FF]').addClass('bg-white/10');
            $toggleBtn.find('.ri-question-line').removeClass('text-secondary').addClass('text-white');
            $item.addClass('shadow-sm').removeClass('shadow-[0_4px_12px_rgba(0,0,0,0.01)]');
        }
    });

    // Enquiry Modal Logic
    const $enquiryModal = $('#enquiry-modal');
    const $closeModalBtn = $('#close-modal-btn');
    const $modalBackdrop = $('#enquiry-modal-backdrop');
    const $modalContent = $('#enquiry-modal-content');
    const $modalHeader = $('#enquiry-modal-header');

    // Drag to Close Bottom Sheet on Mobile
    let startY = 0;
    let currentY = 0;
    let isDragging = false;

    function isMobile() {
        return window.innerWidth < 640;
    }

    function openEnquiryModal() {
        $enquiryModal.removeClass('hidden');
        $('body').addClass('overflow-hidden');
        
        setTimeout(() => {
            $modalBackdrop.removeClass('opacity-0').addClass('opacity-100');
            $modalContent.removeClass('translate-y-full sm:translate-y-4 sm:opacity-0 sm:scale-95')
                         .addClass('translate-y-0 sm:translate-y-0 sm:opacity-100 sm:scale-100');
        }, 10);
    }

    function closeEnquiryModal(isDragged = false) {
        $modalBackdrop.removeClass('opacity-100').addClass('opacity-0');
        
        if (isDragged && modalContentEl) {
            // Smoothly animate the remaining distance down using native transition and GPU-accelerated 100% position
            modalContentEl.style.transition = 'transform 0.3s ease-out';
            modalContentEl.style.transform = 'translateY(100%)';
            
            // Crucial: Reset the Tailwind classes to the closed state so next open slides in beautifully
            $modalContent.removeClass('translate-y-0 sm:translate-y-0 sm:opacity-100 sm:scale-100')
                         .addClass('translate-y-full sm:translate-y-4 sm:opacity-0 sm:scale-95');
        } else {
            $modalContent.removeClass('translate-y-0 sm:translate-y-0 sm:opacity-100 sm:scale-100')
                         .addClass('translate-y-full sm:translate-y-4 sm:opacity-0 sm:scale-95');
        }
        
        $('body').removeClass('overflow-hidden');
        
        setTimeout(() => {
            $enquiryModal.addClass('hidden');
            // Clean up inline styles so next open functions properly
            $modalContent.css('transform', '').css('transition', '');
        }, 300);
    }

    $closeModalBtn.on('click', closeEnquiryModal);
    
    // Close modal when clicking outside of the content
    $enquiryModal.on('click', function(e) {
        if ($(e.target).is($modalBackdrop) || $(e.target).closest('#enquiry-modal-content').length === 0) {
            closeEnquiryModal();
        }
    });

    // Prevent background scrolling on mobile by blocking touchmove on the backdrop/margins
    const modalWrapperEl = document.getElementById('enquiry-modal');
    if (modalWrapperEl) {
        modalWrapperEl.addEventListener('touchmove', function(e) {
            // If the touch is not inside the modal content box, cancel the swipe gesture
            if (!e.target.closest('#enquiry-modal-content')) {
                if (e.cancelable) {
                    e.preventDefault();
                }
            }
        }, { passive: false });
    }

    // Touch Event Handlers for Drag-to-Close on Mobile (Vanilla JS + GPU Acceleration for high performance)
    const modalContentEl = document.getElementById('enquiry-modal-content');
    const modalHeaderEl = document.getElementById('enquiry-modal-header');

    if (modalHeaderEl && modalContentEl) {
        let startY = 0;
        let currentY = 0;
        let isDragging = false;
        let rafId = null;

        modalHeaderEl.addEventListener('touchstart', function(e) {
            if (!isMobile()) return;
            if (e.target.closest('#close-modal-btn')) return;

            startY = e.touches[0].clientY;
            currentY = startY;
            isDragging = true;
            
            // Promote modal content wrapper to its own GPU layer for buttery smooth translations
            modalContentEl.style.willChange = 'transform';
            modalContentEl.style.transition = 'none';
        }, { passive: true });

        modalHeaderEl.addEventListener('touchmove', function(e) {
            if (!isDragging || !isMobile()) return;

            currentY = e.touches[0].clientY;
            const deltaY = currentY - startY;

            if (deltaY > 0) {
                // Prevent standard mobile scrolling during touch-drag to prevent rubberbanding/bounces
                if (e.cancelable) {
                    e.preventDefault();
                }

                // Defer DOM updates to requestAnimationFrame (avoids layout thrashing and drops to 60/120fps)
                if (rafId) cancelAnimationFrame(rafId);
                rafId = requestAnimationFrame(function() {
                    modalContentEl.style.transform = `translateY(${deltaY}px)`;
                });
            }
        }, { passive: false }); // crucial: false to allow e.preventDefault()

        modalHeaderEl.addEventListener('touchend', function(e) {
            if (!isDragging || !isMobile()) return;
            isDragging = false;

            if (rafId) cancelAnimationFrame(rafId);

            // Restore transitions & clear GPU memory
            modalContentEl.style.transition = '';
            modalContentEl.style.willChange = '';

            const deltaY = currentY - startY;
            const threshold = 120; // threshold in pixels to close

            if (deltaY > threshold) {
                closeEnquiryModal(true);
            } else {
                // Smooth snap-back using standard CSS transition
                modalContentEl.style.transform = 'translateY(0)';
            }
        }, { passive: true });
    }

    // Open modal on specific buttons
    $(document).on('click', 'a, button', function(e) {
        const text = $(this).text().trim().toLowerCase();
        const isTrigger = [
            'free counselling', 
            'apply now', 
            'get expert guidance', 
            'need guidance ?', 
            'start your journey now', 
            'contact us now'
        ].some(trigger => text.includes(trigger));
        
        if (isTrigger || $(this).hasClass('open-modal-btn')) {
            e.preventDefault();
            openEnquiryModal();
        }
    });

    // Smooth Scroll Navigation with Sticky Header Offset & Mobile Auto-Close
    $('a[href^="#"]').on('click', function (e) {
        const text = $(this).text().trim().toLowerCase();
        const isModalTrigger = [
            'free counselling', 
            'apply now', 
            'get expert guidance', 
            'need guidance ?', 
            'start your journey now', 
            'contact us now'
        ].some(trigger => text.includes(trigger)) || $(this).hasClass('open-modal-btn');

        if (isModalTrigger) return;

        const targetId = $(this).attr('href');
        if (targetId === '#') return;

        const $target = $(targetId);
        if ($target.length) {
            e.preventDefault();

            // Calculate sticky header outer height dynamically + 20px premium spacing cushion
            const headerHeight = $('header').outerHeight() || 80;
            const cushion = 0;
            const targetPosition = $target.offset().top - headerHeight - cushion;

            const isInsideMobileMenu = $(this).closest('#mobile-menu').length > 0;

            if (isInsideMobileMenu) {
                // UX Optimization: First initiate mobile sidebar sliding closed
                closeMenu();
                
                // Delay smooth scroll slightly so compositor thread isn't choked by dual animations
                setTimeout(() => {
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }, 150);
            } else {
                // Highly optimized native smooth scrolling (fully GPU hardware-accelerated by browser compositor)
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

