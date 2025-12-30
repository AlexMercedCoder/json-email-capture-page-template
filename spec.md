# Project Specification: Configurable Client-Side Offer Page

## Overview
A lightweight, client-side website template designed to capture user emails, add them to a Google Sheet or Airtable, and trigger a file download. The project emphasizes a "no backend" architecture, relying on direct integration with third-party form handlers or webhooks.

## Architecture
- **Stack**: HTML5, CSS3 (Vanilla), JavaScript (ES6+).
- **Hosting**: Static hosting (GitHub Pages, Netlify, Vercel, etc.).
- **No-Code Backend Integration**: 
  - Primary: Google Forms "Form Response" POST hack (Free, no exposed keys).
  - Alternative: Airtable Form or Webhook (requires 3rd party proxy to secure keys if not using a public form URL).
  - *Recommendation*: Use Google Forms submission URL for true serverless/keyless data entry from client-side.

## Features

### 1. Configuration-Driven Architecture
The entire site is generated dynamically from a `config.json` file.

**`config.json` Structure:**
```json
{
  "meta": {
    "title": "My Awesome Offer",
    "favicon": "assets/icon.png"
  },
  "theme": {
    "primaryColor": "#6200EE",
    "secondaryColor": "#03DAC6",
    "backgroundColor": "#FFFFFF",
    "fontFamily": "Roboto, sans-serif"
  },
  "integrations": {
    "googleFormActionUrl": "https://docs.google.com/forms/u/0/d/e/.../formResponse",
    "emailFieldEntryId": "entry.123456789",
    "downloadUrl": "https://example.com/files/my-ebook.pdf"
  },
  "content": [
    {
      "type": "hero",
      "headline": "Download the Ultimate Guide",
      "subheadline": "Learn everything you need to know in 10 minutes.",
      "backgroundImage": "assets/hero.jpg"
    },
    {
      "type": "cta",
      "text": "Get it now!",
      "buttonLabel": "Download"
    }
  ]
}
```

### 2. Component System
The JavaScript engine will parse the `content` array and render blocks sequentially.

**Supported Block Types:**
- **Hero**: Full-width background, headline, subheadline.
- **Content**: Rich text block (HTML allowed config).
- **Features**: Grid of icons/text features.
- **CTA (Call to Action)**: Prominent button or email capture form.
- **Footer**: Standard footer links.

### 3. Email Capture & Download Flow
1. **User Interaction**: User enters email in the CTA block.
2. **Submission**:
   - JS intercepts form submit.
   - Sends `POST` request to the configured Google Form URL (using `fetch` with `mode: 'no-cors'` to avoid CORS errors, or a hidden iframe target for purely legacy support).
3. **Success Handling**:
   - Upon completion (note: `no-cors` returns an opaque response, so we assume success if no network error), the script triggers the download.
4. **Download Trigger**:
   - Creates a hidden `<a>` tag with the `downloadUrl` and programmatically clicks it.
   - Displays a "Thank you" message or modal.

### 4. Aesthetic & Design
- **Style**: Material Design 3 (Material You) influence.
- **Responsiveness**: Mobile-first CSS Grid/Flexbox layouts.
- **Theming**:
  - CSS Variables (`--primary-color`, etc.) are updated at runtime based on the JSON config.
  - Visual hierarchy emphasizing the "Offer" and "Action".

## Implementation Plan

### File Structure
```
/
├── index.html        # Skeleton HTML
├── style.css         # Core styles & Material Design tokens
├── script.js         # Config parser & Renderer
├── config.json       # User configuration
└── assets/           # Images & Icons
```

### Development Phases
1. **Engine Core**: Build the JSON fetcher and block renderer.
2. **Component Library**: Implement the HTML/CSS for Hero, CTA, etc.
3. **Integration Layer**: Implement the `submitToGoogleSheet` and `triggerDownload` functions.
4. **Theming Engine**: Map JSON theme values to CSS Root variables.
