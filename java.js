class CustomSection extends HTMLElement {
  constructor() {
    super();
    this.isOpen = false;
  }

  connectedCallback() {
    const btn = this.querySelector('.section__btn');
    const holder = this.querySelector('.section__text-holder');

    if (btn && holder) {
      btn.addEventListener('click', () => {
        this.isOpen = !this.isOpen;
        
        if (this.isOpen) {
          holder.classList.add('section__text-holder--open');
          btn.textContent = 'Show less';
        } else {
          holder.classList.remove('section__text-holder--open');
          btn.textContent = 'Learn more';
        }
      });
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.classList.add('section--visible');
        } else {
          this.classList.remove('section--visible');
        }
      });
    }, { threshold: 0.15 });

    observer.observe(this);
  }
}

customElements.define('custom-section', CustomSection);