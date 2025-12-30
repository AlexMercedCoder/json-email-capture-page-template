document.addEventListener('DOMContentLoaded', () => {
    init();
});

async function init() {
    try {
        const response = await fetch('config.json');
        if (!response.ok) throw new Error('Failed to load config');
        const config = await response.json();
        
        applyTheme(config.theme);
        renderContent(config);
    } catch (error) {
        console.error('Initialization error:', error);
        document.getElementById('app').innerHTML = '<p class="error">Error loading site configuration.</p>';
    }
}

function applyTheme(theme) {
    const root = document.documentElement;
    if (!theme) return;

    if (theme.primaryColor) root.style.setProperty('--md-sys-color-primary', theme.primaryColor);
    if (theme.onPrimary) root.style.setProperty('--md-sys-color-on-primary', theme.onPrimary);
    if (theme.secondaryColor) root.style.setProperty('--md-sys-color-secondary', theme.secondaryColor);
    if (theme.backgroundColor) root.style.setProperty('--md-sys-color-background', theme.backgroundColor);
    if (theme.surfaceColor) root.style.setProperty('--md-sys-color-surface', theme.surfaceColor);
    if (theme.onSurface) root.style.setProperty('--md-sys-color-on-surface', theme.onSurface);
    if (theme.fontFamily) root.style.setProperty('--md-sys-typescale-body-font', theme.fontFamily);
}

function renderContent(config) {
    // Set Metadata
    if (config.meta) {
        document.title = config.meta.title || 'Offer Page';
        if (config.meta.description) {
            let metaDesc = document.querySelector('meta[name="description"]');
            if (!metaDesc) {
                metaDesc = document.createElement('meta');
                metaDesc.name = "description";
                document.head.appendChild(metaDesc);
            }
            metaDesc.content = config.meta.description;
        }
        // TODO: Handle favicon if needed
    }

    const app = document.getElementById('app');
    app.innerHTML = ''; // Clear loading state

    config.content.forEach(block => {
        const blockElement = createBlock(block, config.integrations);
        if (blockElement) {
            app.appendChild(blockElement);
        }
    });
}

function createBlock(block, integrations) {
    switch (block.type) {
        case 'hero':
            return createHeroBlock(block);
        case 'features':
            return createFeaturesBlock(block);
        case 'cta':
            return createCtaBlock(block, integrations);
        case 'footer':
            return createFooterBlock(block);
        case 'content':
            return createContentBlock(block);
        case 'testimonials':
            return createTestimonialsBlock(block);
        case 'faq':
            return createFaqBlock(block);
        case 'video':
            return createVideoBlock(block);
        case 'pricing':
            return createPricingBlock(block);
        case 'bio':
            return createBioBlock(block);
        case 'countdown':
            return createCountdownBlock(block);
        case 'gallery':
            return createGalleryBlock(block);
        case 'stats':
            return createStatsBlock(block);
        case 'steps':
            return createStepsBlock(block);
        case 'logos':
            return createLogosBlock(block);
        default:
            console.warn(`Unknown block type: ${block.type}`);
            return null;
    }
}

function createContentBlock(data) {
    const section = document.createElement('section');
    section.className = 'content-block container';
    section.innerHTML = `
        <div class="content-wrapper">
            ${data.html}
        </div>
    `;
    return section;
}

function createTestimonialsBlock(data) {
    const section = document.createElement('section');
    section.className = 'testimonials-block';
    
    const container = document.createElement('div');
    container.className = 'container';
    
    if (data.headline) {
        container.innerHTML += `<h2 class="section-title center">${escapeHtml(data.headline)}</h2>`;
    }

    const grid = document.createElement('div');
    grid.className = 'testimonials-grid';

    data.items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'testimonial-card';
        card.innerHTML = `
            <p class="testimonial-quote">"${escapeHtml(item.quote)}"</p>
            <div class="testimonial-author">
                ${item.avatar ? `<img src="${item.avatar}" alt="${escapeHtml(item.name)}" class="testimonial-avatar">` : ''}
                <div class="testimonial-info">
                    <div class="testimonial-name">${escapeHtml(item.name)}</div>
                    <div class="testimonial-role">${escapeHtml(item.role || '')}</div>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });

    container.appendChild(grid);
    section.appendChild(container);
    return section;
}

function createFaqBlock(data) {
    const section = document.createElement('section');
    section.className = 'faq-block container';
    
    if (data.headline) {
        section.innerHTML += `<h2 class="section-title center">${escapeHtml(data.headline)}</h2>`;
    }

    const list = document.createElement('div');
    list.className = 'faq-list';

    data.items.forEach(item => {
        const details = document.createElement('details');
        details.className = 'faq-item';
        details.innerHTML = `
            <summary class="faq-question">
                ${escapeHtml(item.question)}
                <span class="material-symbols-outlined faq-icon">expand_more</span>
            </summary>
            <div class="faq-answer">${item.answer}</div>
        `;
        list.appendChild(details);
    });

    section.appendChild(list);
    return section;
}

function createVideoBlock(data) {
    const section = document.createElement('section');
    section.className = 'video-block';
    section.style.backgroundColor = data.backgroundColor || 'var(--md-sys-color-background)';

    const container = document.createElement('div');
    container.className = 'container';

    if (data.headline) {
        container.innerHTML += `<h2 class="section-title center">${escapeHtml(data.headline)}</h2>`;
    }

    const videoWrapper = document.createElement('div');
    videoWrapper.className = 'video-responsive-wrapper';
    
    // Support youtube embedding by ID or full URL if needed, but simple ID is safer
    let src = data.url;
    if (data.platform === 'youtube') {
       src = `https://www.youtube.com/embed/${data.videoId}`;
    } else if (data.platform === 'vimeo') {
       src = `https://player.vimeo.com/video/${data.videoId}`;
    }

    videoWrapper.innerHTML = `
        <iframe src="${src}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
    `;

    container.appendChild(videoWrapper);
    section.appendChild(container);
    return section;
}

function createPricingBlock(data) {
    const section = document.createElement('section');
    section.className = 'pricing-block';
    
    // Add headline if exists
    if (data.headline) {
        section.innerHTML += `<div class="container center"><h2 class="section-title">${escapeHtml(data.headline)}</h2></div>`;
    }

    const container = document.createElement('div');
    container.className = 'container pricing-grid';
    
    data.items.forEach(item => {
        const card = document.createElement('div');
        card.className = `pricing-card ${item.featured ? 'featured' : ''}`;
        
        // Features list
        const featuresHtml = item.features.map(f => `
            <li class="pricing-feature">
                <span class="material-symbols-outlined check-icon">check</span>
                ${escapeHtml(f)}
            </li>
        `).join('');

        card.innerHTML = `
            ${item.featured ? '<div class="featured-badge">Most Popular</div>' : ''}
            <h3 class="pricing-title">${escapeHtml(item.plan)}</h3>
            <div class="pricing-price">${escapeHtml(item.price)}</div>
            <p class="pricing-desc">${escapeHtml(item.description)}</p>
            <ul class="pricing-features">
                ${featuresHtml}
            </ul>
            <a href="${item.buttonUrl || '#'}" class="btn ${item.featured ? 'btn-primary' : 'btn-outline'}">${escapeHtml(item.buttonLabel || 'Select Plan')}</a>
        `;
        container.appendChild(card);
    });

    section.appendChild(container);
    return section;
}

function createBioBlock(data) {
    const section = document.createElement('section');
    section.className = 'bio-block container';
    
    // Determine layout direction (default left-to-right)
    const reversedClass = data.imagePosition === 'right' ? 'bio-reversed' : '';

    section.innerHTML = `
        <div class="bio-wrapper ${reversedClass}">
            <div class="bio-image-col">
                <img src="${data.imageUrl}" alt="${escapeHtml(data.name)}" class="bio-image">
            </div>
            <div class="bio-content-col">
                <h2 class="section-title" style="margin-bottom: 0.5rem;">${escapeHtml(data.name)}</h2>
                <h4 class="bio-role">${escapeHtml(data.role)}</h4>
                <div class="bio-text">
                    ${data.bioHtml}
                </div>
                ${data.socials ? createSocialLinks(data.socials) : ''}
            </div>
        </div>
    `;
    return section;
}

function createSocialLinks(socials) {
    return `
        <div class="bio-socials">
            ${socials.map(s => `<a href="${s.url}" target="_blank" class="bio-social-link">${escapeHtml(s.label)}</a>`).join('')}
        </div>
    `;
}

function createCountdownBlock(data) {
    const section = document.createElement('section');
    section.className = 'countdown-block';
    
    section.innerHTML = `
        <div class="container center">
            <h2 class="section-title">${escapeHtml(data.headline || 'Limited Time Offer')}</h2>
            <div class="countdown-timer" id="timer-${Date.now()}">
                Loading timer...
            </div>
            ${data.subtext ? `<p class="countdown-subtext">${escapeHtml(data.subtext)}</p>` : ''}
        </div>
    `;

    // Initialize Timer Logic
    const timerEl = section.querySelector('.countdown-timer');
    const targetDate = new Date(data.targetDate).getTime();

    const updateTimer = () => {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            timerEl.innerHTML = "EXPIRED";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        timerEl.innerHTML = `
            <div class="time-unit"><span class="number">${days}</span><span class="label">Days</span></div>
            <div class="time-unit"><span class="number">${hours}</span><span class="label">Hours</span></div>
            <div class="time-unit"><span class="number">${minutes}</span><span class="label">Mins</span></div>
            <div class="time-unit"><span class="number">${seconds}</span><span class="label">Secs</span></div>
        `;
    };

    setInterval(updateTimer, 1000);
    updateTimer(); // run immediately

    return section;
}

function createGalleryBlock(data) {
    const section = document.createElement('section');
    section.className = 'gallery-block container';
    
    if (data.headline) {
        section.innerHTML += `<h2 class="section-title center">${escapeHtml(data.headline)}</h2>`;
    }

    const grid = document.createElement('div');
    grid.className = 'gallery-grid';

    data.images.forEach(img => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.innerHTML = `<img src="${img.url}" alt="${escapeHtml(img.caption || '')}" loading="lazy">`;
        if (img.caption) {
            item.innerHTML += `<div class="gallery-caption">${escapeHtml(img.caption)}</div>`;
        }
        grid.appendChild(item);
    });

    section.appendChild(grid);
    return section;
}

function createStatsBlock(data) {
    const section = document.createElement('section');
    section.className = 'stats-block container';
    
    const grid = document.createElement('div');
    grid.className = 'stats-grid';
    
    data.items.forEach(item => {
        const div = document.createElement('div');
        div.className = 'stat-item';
        div.innerHTML = `
            <div class="stat-number">${escapeHtml(item.value)}</div>
            <div class="stat-label">${escapeHtml(item.label)}</div>
        `;
        grid.appendChild(div);
    });
    
    section.appendChild(grid);
    return section;
}

function createStepsBlock(data) {
    const section = document.createElement('section');
    section.className = 'steps-block container';
    
    if (data.headline) {
        section.innerHTML += `<div class="center"><h2 class="section-title">${escapeHtml(data.headline)}</h2></div>`;
    }
    
    const list = document.createElement('div');
    list.className = 'steps-list';
    
    data.items.forEach((item, index) => {
        const step = document.createElement('div');
        step.className = 'step-item';
        step.innerHTML = `
            <div class="step-number">${index + 1}</div>
            <div class="step-content">
                <h3 class="step-title">${escapeHtml(item.title)}</h3>
                <p class="step-desc">${escapeHtml(item.description)}</p>
            </div>
        `;
        list.appendChild(step);
    });
    
    section.appendChild(list);
    return section;
}

function createLogosBlock(data) {
    const section = document.createElement('section');
    section.className = 'logos-block container';
    
    if (data.headline) {
         section.innerHTML += `<p class="logos-headline center">${escapeHtml(data.headline)}</p>`;
    }
    
    const grid = document.createElement('div');
    grid.className = 'logos-grid';
    
    data.images.forEach(img => {
        const item = document.createElement('img');
        item.src = img.url;
        item.alt = img.alt || 'Logo';
        item.className = 'logo-item';
        grid.appendChild(item);
    });
    
    section.appendChild(grid);
    return section;
}

function createHeroBlock(data) {
    const section = document.createElement('section');
    section.className = 'hero-block';
    if (data.backgroundImage) {
        section.style.backgroundImage = `url('${data.backgroundImage}')`;
    }

    section.innerHTML = `
        <div class="hero-overlay"></div>
        <div class="hero-content">
            <h1 class="hero-title">${escapeHtml(data.headline)}</h1>
            <p class="hero-subtitle">${escapeHtml(data.subheadline)}</p>
        </div>
    `;
    return section;
}

function createFeaturesBlock(data) {
    const section = document.createElement('section');
    section.className = 'features-block';
    
    const container = document.createElement('div');
    container.className = 'container features-grid';

    data.items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'feature-card';
        card.innerHTML = `
            <div class="material-symbols-outlined feature-icon">${item.icon}</div>
            <h3 class="feature-title">${escapeHtml(item.title)}</h3>
            <p class="feature-desc">${escapeHtml(item.description)}</p>
        `;
        container.appendChild(card);
    });

    section.appendChild(container);
    return section;
}

function createCtaBlock(data, integrations) {
    const section = document.createElement('section');
    section.className = 'cta-block';
    
    section.innerHTML = `
        <div class="container">
            <div class="cta-card">
                <h2 class="cta-headline">${escapeHtml(data.headline || 'Download Now')}</h2>
                <p class="cta-text">${escapeHtml(data.text)}</p>
                <form class="email-form" id="emailCaptureForm">
                    <input type="email" name="email" class="form-input" placeholder="Enter your email address" required>
                    <button type="submit" class="btn btn-primary">${escapeHtml(data.buttonLabel || 'Submit')}</button>
                </form>
            </div>
        </div>
    `;

    const form = section.querySelector('#emailCaptureForm');
    form.addEventListener('submit', (e) => handleFormSubmit(e, integrations));

    return section;
}

function createFooterBlock(data) {
    const footer = document.createElement('footer');
    footer.className = 'footer-block';
    
    let linksHtml = '';
    if (data.links && data.links.length > 0) {
        linksHtml = `<div class="footer-links">
            ${data.links.map(link => `<a href="${link.url}" class="footer-link">${escapeHtml(link.label)}</a>`).join('')}
        </div>`;
    }

    footer.innerHTML = `
        <div class="container">
            <p>${escapeHtml(data.text)}</p>
            ${linksHtml}
        </div>
    `;
    return footer;
}

async function handleFormSubmit(e, integrations) {
    e.preventDefault();
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerText;
    
    submitBtn.disabled = true;
    submitBtn.innerText = 'Processing...';

    const formData = new FormData(e.target);
    const email = formData.get('email');

    // Prepare Google Form Data
    // We construct a URLSearchParams object to emulate the form data payload
    const googleFormData = new URLSearchParams();
    if (integrations.emailFieldEntryId) {
        googleFormData.append(integrations.emailFieldEntryId, email);
    }
    
    const actionUrl = integrations.googleFormActionUrl;

    try {
        if (actionUrl && actionUrl !== 'YOUR_GOOGLE_FORM_ACTION_URL_HERE') {
            // Send to Google Forms
            // mode: 'no-cors' is critical here because Google Forms doesn't send CORS headers for this
            // We won't be able to read the response, but the submission will populate the sheet.
            await fetch(actionUrl, {
                method: 'POST',
                mode: 'no-cors',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                },
                body: googleFormData
            });
        } else {
            console.warn('Google Form Action URL not configured. Simulating submission.');
            await new Promise(resolve => setTimeout(resolve, 1000));
        }

        // Trigger Download
        if (integrations.downloadUrl && integrations.downloadUrl !== '#') {
            triggerDownload(integrations.downloadUrl);
        } else {
            alert('Thank you! (Download URL not configured)');
        }

        // Show success state
        e.target.innerHTML = '<div class="success-message"><h3>Success!</h3><p>Your download should start automatically.</p></div>';

    } catch (err) {
        console.error('Submission failed', err);
        submitBtn.innerText = 'Error. Try again.';
        submitBtn.disabled = false;
        alert('There was an issue submitting the form. Please try again.');
    }
}

function triggerDownload(url) {
    const link = document.createElement('a');
    link.href = url;
    // 'download' attribute works for same-origin or if server sends correct headers
    // For external files, it usually opens in new tab or downloads depending on browser/server settings
    link.setAttribute('download', ''); 
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Utility to prevent XSS in rendered content
function escapeHtml(unsafe) {
    if (!unsafe) return '';
    return unsafe
         .replace(/&/g, "&amp;")
         .replace(/</g, "&lt;")
         .replace(/>/g, "&gt;")
         .replace(/"/g, "&quot;")
         .replace(/'/g, "&#039;");
}
