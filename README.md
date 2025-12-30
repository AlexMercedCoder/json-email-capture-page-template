# Configurable Client-Side Offer Page Template

A professional, lightweight, and "no-code backend" website template designed for high-conversion offer pages. It captures emails directly to a Google Sheet (via Google Forms) and delivers digital downloads without needing a server, database, or paid automation service.

**Perfect for:** E-books, Whitepapers, Waitlists, Lead Magnets, and Simple Landing Pages.

## 🚀 Key Features

-   **Zero Backend**: Runs entirely in the browser (HTML/CSS/JS). Host it for free on GitHub Pages, Netlify, or Vercel.
-   **JSON-Driven**: Build your entire page layout by editing a single `config.json` file. No HTML coding required for content updates.
-   **15+ Block Types**: Includes everything you need: Hero, Pricing, Testimonials, countdowns, and more.
-   **Themeable**: Change the entire look (colors, fonts) instantly by pasting a JSON theme.
-   **Free Database**: Uses Google Forms to store emails securely and for free.

---

## 🏁 Quick Start

1.  **Download** this repository.
2.  **Open** `index.html` in your browser to see the live demo.
3.  **Edit** `config.json` to change the text and images.
4.  **Connect** your data: Follow the [Google Form Setup Guide](docs/google-form-setup.md).
5.  **Deploy**: Upload the folder to any static hosting provider.

---

## 📚 Documentation Index

### 🛠️ Guides & Setup
*   **[Google Form Setup Guide](docs/google-form-setup.md)**: **(Start Here)** How to connect the email form to your Google Sheet.
*   **[20 Premade Themes](docs/themes.md)**: A collection of copy-paste color palettes (Dark Mode, Corporate, Retro, etc.).

### ⚙️ Core Configuration
*   **[Meta Config](docs/meta.md)**: SEO titles, descriptions, and favicons.
*   **[Theme Config](docs/theme.md)**: Customizing colors and fonts manually.
*   **[Integrations](docs/integrations.md)**: Setting up the backend URLs and download links.

### 📦 Page Blocks
Mix and match these blocks in the `content` array of your `config.json` to build your page.

#### Hero & Introduction
*   **[Hero](docs/hero.md)**: Large header with background image and main headline.
*   **[Logos](docs/logos.md)**: "Trusted By" bar for client logos or press mentions.
*   **[Stats](docs/stats.md)**: Highlight key metrics (e.g., "10k+ Downloads").

#### Features & Details
*   **[Features](docs/features.md)**: Grid of icons and text highlighting benefits.
*   **[Content](docs/content.md)**: Freeform HTML block for long-form text or stories.
*   **[Gallery](docs/gallery.md)**: Image grid to showcase your product.
*   **[Video](docs/video.md)**: Embed YouTube or Vimeo videos.

#### Social Proof & Trust
*   **[Testimonials](docs/testimonials.md)**: Quotes from happy customers.
*   **[Bio](docs/bio.md)**: Introduce the creator or author.
*   **[FAQ](docs/faq.md)**: Accordion-style Frequently Asked Questions.

#### Conversion & Action
*   **[Steps](docs/steps.md)**: "How it Works" numbered list.
*   **[Pricing](docs/pricing.md)**: plan comparison cards.
*   **[Countdown](docs/countdown.md)**: Urgency timer for limited-time offers.
*   **[CTA](docs/cta.md)**: The primary email capture form and download trigger.

#### Structure
*   **[Footer](docs/footer.md)**: Copyright text and legal links.

---

## 💻 Development

If you want to customize the code beyond the configuration:

-   **`script.js`**: Contains the logic for parsing the JSON and rendering the HTML blocks.
-   **`style.css`**: Contains the CSS Variables (Theming) and styles for all components.
-   **`index.html`**: The skeleton loader for the application.

## 📄 License
Open Source. Feel free to use this for personal or commercial projects.
