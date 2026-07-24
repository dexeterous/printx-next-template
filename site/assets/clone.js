(() => {
  const openedDropdowns = new Set();

  const closeDropdown = (dropdown) => {
    const list = dropdown.querySelector('.w-dropdown-list');
    const toggle = dropdown.querySelector('.w-dropdown-toggle, .dropdown-toogle');
    if (!list) return;
    list.classList.remove('is-open');
    list.style.display = 'none';
    list.style.height = '0px';
    list.style.opacity = '0';
    toggle?.setAttribute('aria-expanded', 'false');
    openedDropdowns.delete(dropdown);
  };

  const openDropdown = (dropdown) => {
    const list = dropdown.querySelector('.w-dropdown-list');
    const toggle = dropdown.querySelector('.w-dropdown-toggle, .dropdown-toogle');
    if (!list) return;
    openedDropdowns.forEach((item) => {
      if (item !== dropdown) closeDropdown(item);
    });
    list.classList.add('is-open');
    list.style.display = 'block';
    list.style.height = 'auto';
    list.style.opacity = '1';
    toggle?.setAttribute('aria-expanded', 'true');
    openedDropdowns.add(dropdown);
  };

  document.querySelectorAll('.w-dropdown').forEach((dropdown) => {
    const toggle = dropdown.querySelector('.w-dropdown-toggle, .dropdown-toogle');
    if (!toggle) return;
    toggle.addEventListener('click', (event) => {
      event.preventDefault();
      const isOpen = openedDropdowns.has(dropdown);
      isOpen ? closeDropdown(dropdown) : openDropdown(dropdown);
    });
    dropdown.addEventListener('mouseenter', () => openDropdown(dropdown));
    dropdown.addEventListener('mouseleave', () => closeDropdown(dropdown));
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.w-dropdown')) {
      Array.from(openedDropdowns).forEach(closeDropdown);
    }
  });

  document.querySelectorAll('.w-nav').forEach((nav) => {
    const button = nav.querySelector('.w-nav-button');
    const menu = nav.querySelector('.w-nav-menu');
    if (!button || !menu) return;
    button.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('is-open');
      button.classList.toggle('w--open', isOpen);
      button.setAttribute('aria-expanded', String(isOpen));
    });
  });

  const cartWrapper = document.querySelector('.w-commerce-commercecartcontainerwrapper');
  const cartOpeners = document.querySelectorAll('.w-commerce-commercecartopenlink');
  const cartClosers = document.querySelectorAll('.w-commerce-commercecartcloselink, [data-node-type="commerce-cart-close-link"]');

  const setCartOpen = (isOpen) => {
    if (!cartWrapper) return;
    cartWrapper.classList.toggle('is-open', isOpen);
    cartWrapper.setAttribute('aria-hidden', String(!isOpen));
    cartWrapper.style.display = isOpen ? 'flex' : 'none';
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  cartOpeners.forEach((opener) => {
    opener.addEventListener('click', (event) => {
      event.preventDefault();
      setCartOpen(true);
    });
  });

  cartClosers.forEach((closer) => {
    closer.addEventListener('click', (event) => {
      event.preventDefault();
      setCartOpen(false);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setCartOpen(false);
  });

  cartWrapper?.addEventListener('click', (event) => {
    if (event.target === cartWrapper) setCartOpen(false);
  });

  document.querySelectorAll('.w-form form').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const wrapper = form.closest('.w-form');
      const done = wrapper?.querySelector('.w-form-done');
      const fail = wrapper?.querySelector('.w-form-fail');

      done?.classList.remove('clone-visible');
      fail?.classList.remove('clone-visible');

      if (!form.checkValidity()) {
        form.reportValidity();
        fail?.classList.add('clone-visible');
        return;
      }

      form.reset();
      done?.classList.add('clone-visible');
    });
  });

  document.querySelectorAll('input[type="radio"], .w-commerce-commerceaddtocartoptionpill').forEach((option) => {
    option.addEventListener('click', () => {
      const group = option.closest('[role="radiogroup"], .w-commerce-commerceaddtocartoptionlist, form') || document;
      group.querySelectorAll('.is-selected, [aria-checked="true"]').forEach((selected) => {
        selected.classList.remove('is-selected');
        selected.setAttribute?.('aria-checked', 'false');
      });
      option.classList.add('is-selected');
      option.setAttribute?.('aria-checked', 'true');
    });
  });

  document.querySelectorAll('input[type="number"], .w-commerce-commerceaddtocartquantityinput').forEach((input) => {
    input.addEventListener('change', () => {
      const min = Number(input.getAttribute('min') || '1');
      const value = Number(input.value || min);
      input.value = String(Math.max(min, Number.isFinite(value) ? value : min));
    });
  });
})();
