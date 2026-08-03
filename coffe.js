const navbar = document.getElementById('mainNav');
const navLinks = document.querySelectorAll('.navbar .nav-link');
const navbarCollapse = document.querySelector('.navbar-collapse');
const navbarToggler = document.querySelector('.navbar-toggler');
const searchToggle = document.querySelector('.search-toggle');
const searchOverlay = document.getElementById('searchOverlay');
const searchClose = document.querySelector('.search-close');
const searchInput = document.getElementById('searchInput');
const searchForm = document.getElementById('searchForm');
const revealItems = document.querySelectorAll('.reveal');
const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

const setNavbarHeight = () => {
    if (!navbar) return;
    document.documentElement.style.setProperty('--navbar-height', `${navbar.offsetHeight}px`);
};

const updateNavbarState = () => {
    if (!navbar) return;
    navbar.classList.toggle('navbar-scrolled', window.scrollY > 20);
};

const setActiveLink = () => {
    const scrollPosition = window.scrollY + 140;
    let activeFound = false;

    navLinks.forEach((link) => {
        const targetId = link.getAttribute('href');
        if (!targetId || !targetId.startsWith('#') || targetId === '#') return;

        const section = document.querySelector(targetId);
        if (!section) return;

        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            navLinks.forEach((item) => item.classList.remove('active'));
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
            activeFound = true;
        } else {
            link.classList.remove('active');
            link.removeAttribute('aria-current');
        }
    });

    if (!activeFound) {
        const homeLink = document.querySelector('.navbar .nav-link[href="#home"]');
        if (homeLink) {
            homeLink.classList.add('active');
            homeLink.setAttribute('aria-current', 'page');
        }
    }
};

navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        if (window.innerWidth < 992 && navbarCollapse && navbarCollapse.classList.contains('show')) {
            navbarCollapse.classList.remove('show');
            navbarToggler?.setAttribute('aria-expanded', 'false');
        }
    });
});

const openSearchOverlay = () => {
    if (!searchOverlay) return;
    searchOverlay.classList.add('show');
    searchOverlay.setAttribute('aria-hidden', 'false');
    searchInput?.focus();
};

const closeSearchOverlay = () => {
    if (!searchOverlay) return;
    searchOverlay.classList.remove('show');
    searchOverlay.setAttribute('aria-hidden', 'true');
    searchToggle?.focus();
};

if (searchToggle) {
    searchToggle.addEventListener('click', (event) => {
        event.preventDefault();
        if (searchOverlay?.classList.contains('show')) {
            closeSearchOverlay();
        } else {
            openSearchOverlay();
        }
    });
}

if (searchClose) {
    searchClose.addEventListener('click', closeSearchOverlay);
}

searchOverlay?.addEventListener('click', (event) => {
    if (event.target === searchOverlay) {
        closeSearchOverlay();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeSearchOverlay();
    }
});

const searchFeedback = document.getElementById('searchFeedback');

const clearSearchFeedback = () => {
    if (searchFeedback) {
        searchFeedback.textContent = '';
    }
};

const highlightCard = (card) => {
    card.classList.add('search-highlight');
    window.setTimeout(() => {
        card.classList.remove('search-highlight');
    }, 2500);
};

searchForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    clearSearchFeedback();
    if (!searchInput) return;

    const query = searchInput.value.trim();
    if (!query) {
        searchFeedback.textContent = 'Please enter a search term.';
        searchInput.focus();
        return;
    }

    const menuCards = Array.from(document.querySelectorAll('.menu-section .card'));
    const normalizedQuery = query.toLowerCase();

    const foundCard = menuCards.find((card) => {
        const title = card.querySelector('.card-title')?.textContent ?? '';
        const description = card.querySelector('.card-text')?.textContent ?? '';
        return title.toLowerCase().includes(normalizedQuery) || description.toLowerCase().includes(normalizedQuery);
    });

    if (!foundCard) {
        searchFeedback.textContent = 'No matching menu item found. Try another search term.';
        searchInput.focus();
        return;
    }

    closeSearchOverlay();
    foundCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    highlightCard(foundCard);
});

if (!reduceMotionQuery.matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealItems.forEach((item) => revealObserver.observe(item));
} else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
}

window.addEventListener('scroll', () => {
    updateNavbarState();
    setNavbarHeight();
    setActiveLink();
}, { passive: true });

window.addEventListener('resize', setNavbarHeight, { passive: true });
window.addEventListener('load', () => {
    setNavbarHeight();
    updateNavbarState();
    setActiveLink();
});
document.addEventListener('DOMContentLoaded', () => {
    setNavbarHeight();
    updateNavbarState();
    setActiveLink();
});

const contactForm = document.querySelector('.contact-form-card form');
const formMessage = document.getElementById('formMessage');

if (contactForm && formMessage) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const requiredFields = contactForm.querySelectorAll('input[required], textarea[required]');
        let allFilled = true;

        requiredFields.forEach((field) => {
            if (!field.value.trim()) {
                allFilled = false;
            }
        });

        if (!allFilled) {
            formMessage.textContent = 'Please fill in all required fields.';
            formMessage.className = 'form-message error';
            return;
        }

        formMessage.textContent = 'Message sent successfully!';
        formMessage.className = 'form-message success';
        contactForm.reset();
    });
}

const newsletterForm = document.querySelector('.newsletter-form');
const newsletterInput = document.querySelector('#newsletterEmail');
const newsletterButton = document.querySelector('.newsletter-form button');

const getStoredEmails = () => {
    try {
        const stored = localStorage.getItem('coffeeShopSubscribers');
        return stored ? JSON.parse(stored) : [];
    } catch (error) {
        return [];
    }
};

const saveEmail = (email) => {
    const emails = getStoredEmails();
    if (!emails.includes(email)) {
        emails.push(email);
        localStorage.setItem('coffeeShopSubscribers', JSON.stringify(emails));
    }
};

const showNewsletterMessage = (message, type) => {
    const messageBox = document.querySelector('.newsletter-message') || document.createElement('div');

    if (!messageBox.classList.contains('newsletter-message')) {
        messageBox.className = 'newsletter-message';
        newsletterForm.appendChild(messageBox);
    }

    messageBox.textContent = message;
    messageBox.className = `newsletter-message show ${type}`;
};

const resetNewsletterButton = () => {
    if (newsletterButton) {
        newsletterButton.disabled = false;
        newsletterButton.textContent = 'Subscribe';
    }
};

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

if (newsletterForm && newsletterInput && newsletterButton) {
    newsletterForm.addEventListener('submit', (event) => {
        event.preventDefault();
    });

    newsletterButton.addEventListener('click', () => {
        const email = newsletterInput.value.trim();

        if (!isValidEmail(email)) {
            showNewsletterMessage('Please enter a valid email address.', 'error');
            return;
        }

        const storedEmails = getStoredEmails();
        if (storedEmails.includes(email.toLowerCase())) {
            showNewsletterMessage('This email is already subscribed.', 'error');
            return;
        }

        newsletterButton.disabled = true;
        newsletterButton.textContent = 'Subscribing...';

        window.setTimeout(() => {
            saveEmail(email.toLowerCase());
            newsletterInput.value = '';
            showNewsletterMessage('Thank you for subscribing!', 'success');
            resetNewsletterButton();
        }, 1500);
    });
}

const orderModal = document.getElementById('orderModal');
const orderForm = document.getElementById('orderForm');
const orderStatus = document.getElementById('orderStatus');
const orderDrinkSelect = document.getElementById('orderDrink');
const openOrderButtons = Array.from(document.querySelectorAll('.open-order-btn'));
const menuOrderButtons = Array.from(document.querySelectorAll('.menu-section .card .btn-dark'));
const orderModalClose = document.querySelector('.modal-close');

const populateDrinkSelect = () => {
    if (!orderDrinkSelect) return;
    const menuTitles = Array.from(document.querySelectorAll('.menu-section .card-title'))
        .map((title) => title.textContent.trim())
        .filter(Boolean);

    const placeholder = orderDrinkSelect.querySelector('option[value=""]');
    orderDrinkSelect.innerHTML = '';
    if (placeholder) {
        orderDrinkSelect.appendChild(placeholder);
    }

    menuTitles.forEach((title) => {
        const option = document.createElement('option');
        option.value = title;
        option.textContent = title;
        orderDrinkSelect.appendChild(option);
    });
};

const openOrderModal = (selectedDrink = '') => {
    if (!orderModal) return;
    orderModal.classList.add('active');
    orderModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (orderStatus) {
        orderStatus.textContent = '';
        orderStatus.className = 'order-status';
    }

    if (orderDrinkSelect) {
        if (orderDrinkSelect.options.length <= 1) {
            populateDrinkSelect();
        }
        if (selectedDrink) {
            orderDrinkSelect.value = selectedDrink;
        }
    }
};

const closeOrderModal = () => {
    if (!orderModal) return;
    orderModal.classList.remove('active');
    orderModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
};

openOrderButtons.forEach((button) => {
    button.addEventListener('click', () => openOrderModal());
});

menuOrderButtons.forEach((button) => {
    button.addEventListener('click', (event) => {
        event.preventDefault();
        const productCard = button.closest('.card');
        const drinkName = productCard?.querySelector('.card-title')?.textContent.trim() || '';
        openOrderModal(drinkName);
    });
});

if (orderModalClose) {
    orderModalClose.addEventListener('click', closeOrderModal);
}

if (orderModal) {
    orderModal.addEventListener('click', (event) => {
        if (event.target === orderModal) {
            closeOrderModal();
        }
    });
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && orderModal?.classList.contains('active')) {
        closeOrderModal();
    }
});

if (orderForm && orderStatus) {
    orderForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = orderForm.querySelector('#orderName')?.value.trim();
        const email = orderForm.querySelector('#orderEmail')?.value.trim();
        const phone = orderForm.querySelector('#orderPhone')?.value.trim();
        const drink = orderForm.querySelector('#orderDrink')?.value;
        const size = orderForm.querySelector('#orderSize')?.value;
        const method = orderForm.querySelector('input[name="orderMethod"]:checked')?.value;
        const submitButton = orderForm.querySelector('button[type="submit"]');

        if (!name || !email || !phone || !drink || !size || !method) {
            orderStatus.textContent = 'Please fill in all required order fields.';
            orderStatus.className = 'order-status error';
            return;
        }

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = 'Placing order...';
        }

        window.setTimeout(() => {
            orderStatus.textContent = 'Order successfully placed!';
            orderStatus.className = 'order-status success';
            orderForm.reset();
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = 'Confirm Order';
            }
        }, 1200);
    });
}

const galleryCards = Array.from(document.querySelectorAll('.gallery-card'));
const galleryLightbox = document.getElementById('galleryLightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');
const openGalleryPreviewButton = document.getElementById('openGalleryPreview');

let currentGalleryIndex = 0;

const updateLightbox = (index) => {
    const card = galleryCards[index];
    if (!card || !galleryLightbox) return;

    const image = card.querySelector('img');
    const caption = card.querySelector('.gallery-overlay h3');

    if (image) {
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt || caption?.textContent || 'Gallery image';
    }
    lightboxCaption.textContent = caption?.textContent || '';
    currentGalleryIndex = index;
};

const openLightbox = (index = 0) => {
    if (!galleryLightbox) return;
    updateLightbox(index);
    galleryLightbox.classList.add('active');
    galleryLightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
};

const closeLightbox = () => {
    if (!galleryLightbox) return;
    galleryLightbox.classList.remove('active');
    galleryLightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
};

const showPreviousGalleryItem = () => {
    const nextIndex = (currentGalleryIndex - 1 + galleryCards.length) % galleryCards.length;
    updateLightbox(nextIndex);
};

const showNextGalleryItem = () => {
    const nextIndex = (currentGalleryIndex + 1) % galleryCards.length;
    updateLightbox(nextIndex);
};

galleryCards.forEach((card, index) => {
    card.addEventListener('click', () => openLightbox(index));
});

openGalleryPreviewButton?.addEventListener('click', () => openLightbox(0));
lightboxClose?.addEventListener('click', closeLightbox);
lightboxPrev?.addEventListener('click', showPreviousGalleryItem);
lightboxNext?.addEventListener('click', showNextGalleryItem);

galleryLightbox?.addEventListener('click', (event) => {
    if (event.target === galleryLightbox) {
        closeLightbox();
    }
});

document.addEventListener('keydown', (event) => {
    if (!galleryLightbox?.classList.contains('active')) return;

    if (event.key === 'Escape') {
        closeLightbox();
    }
    if (event.key === 'ArrowLeft') {
        showPreviousGalleryItem();
    }
    if (event.key === 'ArrowRight') {
        showNextGalleryItem();
    }
});
