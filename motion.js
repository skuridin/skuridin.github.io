'use strict';

(() => {
    if ('IntersectionObserver' in window) {
        document.documentElement.classList.add('js');
        // The root reaches far above the viewport, so items a fast scroll jumps past still count as seen.
        const observer = new IntersectionObserver((entries) => {
            for (const { target, isIntersecting, boundingClientRect } of entries) {
                if (!isIntersecting) {
                    continue;
                }
                if (boundingClientRect.bottom <= 0) {
                    target.classList.remove('reveal');
                } else {
                    target.classList.add('is-in');
                }
                observer.unobserve(target);
            }
        }, { rootMargin: '100000px 0px -8% 0px' });
        document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));
    }

    const hero = document.querySelector('.hero');
    if (hero) {
        const loadMosaic = () => import('./mosaic.js').catch((error) => console.error(error));
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    observer.disconnect();
                    loadMosaic();
                }
            });
            observer.observe(hero);
        } else {
            loadMosaic();
        }
    }
})();
