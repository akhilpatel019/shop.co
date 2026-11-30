if (!customElements.get('nw-reviews')) {
  class NwReviews extends HTMLElement {
    constructor() {
      super();
      this.swiper = null;
    }

    connectedCallback() {
      this.initSlider();
    }

    disconnectedCallback() {
      if (this.swiper) {
        this.swiper.destroy(true, true);
        this.swiper = null;
      }
    }

    initSlider() {
      const swiperEl = this.querySelector('.nw-reviews__swiper');
      if (!swiperEl) return;

      const wrapper = swiperEl.querySelector('.swiper-wrapper');
      const originalSlides = Array.from(swiperEl.querySelectorAll('.swiper-slide'));
      if (!wrapper || !originalSlides.length) return;

      // Ensure enough slides exist so Swiper loop + centeredSlides never shows blank gaps on wide screens
      if (originalSlides.length > 1) {
        while (wrapper.children.length < 10) {
          originalSlides.forEach((slide) => {
            const clone = slide.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            clone.dataset.nwClone = 'true';
            wrapper.appendChild(clone);
          });
        }
      }

      const prevBtn = this.querySelector('.nw-reviews__btn--prev');
      const nextBtn = this.querySelector('.nw-reviews__btn--next');
      const autoplayEnabled = this.dataset.autoplay === 'true';
      const delaySeconds = Number(this.dataset.autoplayDelay) || 3;
      const pauseOnHover = this.dataset.pauseOnHover !== 'false';

      window.nwWhenSwiperReady(() => {
        if (!this.isConnected || this.swiper) return;

        const useLoop = originalSlides.length > 1;
        const autoplayConfig = window.nwAutoplayEnabled(autoplayEnabled)
          ? {
              delay: delaySeconds * 1000,
              disableOnInteraction: false,
              pauseOnMouseEnter: pauseOnHover,
            }
          : false;

        this.swiper = new Swiper(swiperEl, {
          slidesPerView: 1,
          spaceBetween: 16,
          loop: useLoop,
          loopAdditionalSlides: useLoop ? 2 : 0,
          watchOverflow: true,
          autoplay: autoplayConfig,
          navigation:
            prevBtn && nextBtn
              ? {
                  prevEl: prevBtn,
                  nextEl: nextBtn,
                }
              : false,
          breakpoints: {
            768: {
              slidesPerView: 'auto',
              spaceBetween: 20,
              centeredSlides: true,
            },
          },
        });
      });
    }
  }

  customElements.define('nw-reviews', NwReviews);
}
