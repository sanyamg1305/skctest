// Wait for DOM and Third-party libraries
window.addEventListener('load', () => {
    // Register GSAP Plugins
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

    // 1. Loader Animation
    const loader = document.getElementById('loader');
    const tl = gsap.timeline();

    tl.to('.loader-bar::after', { duration: 1.5, x: '100%', ease: 'power2.inOut' })
      .to(loader, { duration: 0.8, opacity: 0, pointerEvents: 'none', ease: 'power2.out' })
      .from('.hero-content .reveal-text', {
          duration: 1.2,
          y: 100,
          stagger: 0.2,
          ease: 'power4.out',
          clearProps: 'all'
      }, "-=0.4")
      .from('.hero-visual', {
          duration: 1.5,
          opacity: 0,
          scale: 0.9,
          ease: 'power3.out'
      }, "-=1.2")
      .from('.floating-card', {
          duration: 1,
          opacity: 0,
          y: 30,
          stagger: 0.3,
          ease: 'back.out(1.7)'
      }, "-=0.8");

    // 2. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    ScrollTrigger.create({
        start: 'top -80',
        onUpdate: (self) => {
            if (self.direction === 1) {
                navbar.classList.add('scrolled');
            } else if (self.scroll() < 80) {
                navbar.classList.remove('scrolled');
            }
        }
    });

    // 3. Section Reveal Animations
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        const header = section.querySelector('h2');
        const content = section.querySelectorAll('p, .about-card, .work-item, .persona-card');

        gsap.from(header, {
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
            },
            duration: 1,
            y: 50,
            opacity: 0,
            ease: 'power3.out'
        });

        gsap.from(content, {
            scrollTrigger: {
                trigger: section,
                start: 'top 75%',
            },
            duration: 1,
            y: 40,
            opacity: 0,
            stagger: 0.15,
            ease: 'power3.out'
        });
    });

    // 4. Floating Cards Animation (Continuous)
    gsap.to('.card-1', {
        y: -15,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });
    gsap.to('.card-2', {
        y: 15,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 0.5
    });

    // 5. Positioning Toggle
    const posButtons = document.querySelectorAll('.pos-toggle button');
    const posContents = document.querySelectorAll('.pos-content');

    posButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.type;
            
            // Update buttons
            posButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update content with animation
            gsap.to(posContents, { duration: 0.3, opacity: 0, y: 10, display: 'none', onComplete: () => {
                const activeContent = document.getElementById(`pos-${target}`);
                activeContent.style.display = 'block';
                gsap.fromTo(activeContent, 
                    { opacity: 0, y: 10 }, 
                    { duration: 0.5, opacity: 1, y: 0 }
                );
            }});
        });
    });

    // 6. Mobile Menu (Simple Toggle)
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            // In a real app we'd animate this properly
        });
    }

    // 7. CTA Box Parallax
    gsap.to('.cta-box', {
        scrollTrigger: {
            trigger: '.final-cta',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        },
        y: -50,
        ease: 'none'
    });

});
