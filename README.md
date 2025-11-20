# Modern Landing Page Template

A professional, responsive landing page template built with Node.js, featuring a modern UI with animated elements and a working contact form with email integration.

## 🚀 Tech Stack

- **Node.js 20 LTS** - JavaScript runtime
- **Express.js** - Minimalist web framework
- **Docker** - Containerization
- **Docker Compose** - Container orchestration
- **Nodemailer** - Email sending functionality

## ✨ UI Features

- ✅ **Fixed animated navbar** - Stays visible on scroll with smooth animations
- ✅ **Responsive hamburger menu** - Sliding side menu on mobile devices
- ✅ **Smooth scrolling** - Fluid navigation between sections
- ✅ **Fully responsive design** - Optimized for desktop, tablet, and mobile
- ✅ **Hover effects** - Animations on links and buttons
- ✅ **Backdrop blur** - Modern transparency effect on navbar
- ✅ **Neural network animation** - Animated background with particle effects
- ✅ **Toast notifications** - Modern notification system for user feedback
- ✅ **Form validation** - Client-side validation with visual feedback
- ✅ **Working contact form** - Email integration with Gmail SMTP
- ✅ **Multi-language support** - 🇺🇸 English and 🇪🇸 Spanish with automatic detection

## 📁 Project Structure

```
basic-landing-page-node/
├── src/
│   ├── website/
│   │   ├── assets/
│   │   │   ├── css/
│   │   │   │   └── style.css
│   │   │   ├── js/
│   │   │   │   ├── i18n.js         # Multi-language translations
│   │   │   │   └── main.js         # Main application logic
│   │   │   └── images/
│   │   │       └── (your logo here)
│   │   └── index.html
│   ├── server.js
│   └── package.json
├── Dockerfile
├── docker-compose.yml
├── Makefile
├── .env (create from env.example)
└── README.md
```

## 🛠️ Installation and Setup

### Prerequisites

- Docker >= 20.10
- Docker Compose >= 2.0
- Make (optional, but recommended)
- Gmail account with "App Passwords" enabled (for email sending)

### Available Commands

#### With Make (Recommended)

```bash
# View all available commands
make help

# Build Docker images
make build

# Start the application
make start

# Stop the application
make down

# Restart the application
make restart

# View logs in real-time
make logs

# Clean everything (containers, images, volumes)
make clean
```

#### Without Make (Direct Docker Compose)

```bash
# Build images
docker-compose build

# Start containers
docker-compose up -d

# Stop containers
docker-compose down

# View logs
docker-compose logs -f
```

## 🌐 Accessing the Application

Once started, the application will be available at:

- **URL**: http://localhost:3000
- **Health Check**: http://localhost:3000/health

## 🔧 Local Development

### Option 1: Docker with Hot Reload (Recommended)

The easiest way to develop is using Docker with volume mounting. Changes to HTML, CSS, and JS files will be reflected immediately without rebuilding the container.

**Setup:**

1. **Edit `src/.env` and set:**
   ```bash
   NODE_ENV=development
   ```

2. **Start the application:**
   ```bash
   make start
   # or
   docker-compose up -d
   ```

3. **Edit files in `src/website/`** and refresh your browser - changes appear instantly! ✨

4. **View logs:**
   ```bash
   make logs
   ```

**What gets hot-reloaded:**
- ✅ `src/website/index.html` - HTML changes
- ✅ `src/website/assets/css/style.css` - CSS changes  
- ✅ `src/website/assets/js/main.js` - JavaScript changes
- ✅ `src/website/assets/js/i18n.js` - Translation changes
- ✅ Any images or assets

**When you need to rebuild:**
- ❌ Changes to `src/server.js` (backend code)
- ❌ Changes to `src/package.json` (dependencies)
- ❌ Adding/removing npm packages

**To rebuild after backend changes:**
```bash
make down
make build
make start
```

### Option 2: Without Docker

To develop without Docker:

```bash
# Navigate to src directory
cd src

# Install dependencies
npm install

# Development mode (with auto-reload for server)
npm run dev

# Production mode
npm start
```

**Note:** With `npm run dev`, the server restarts on changes but you still need to refresh the browser.

## 📧 Email Configuration

The contact form sends real emails using Gmail SMTP. Follow these steps:

### 1. Create the `.env` file

Copy the example file and configure it:

```bash
cp env.example .env
```

### 2. Configure Gmail for SMTP

To use Gmail you need to enable **"App Passwords"**:

1. Go to your Google Account → Security
2. Enable 2-factor authentication if not already enabled
3. Search for "App Passwords"
4. Generate a new password for "Mail"
5. Copy the 16-character password

📖 **Official documentation**: https://support.google.com/accounts/answer/185833

### 3. Edit the `.env` file

```bash
# Gmail SMTP Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com            # Email that SENDS (your Gmail account)
SMTP_PASS=xxxx xxxx xxxx xxxx             # App password (without spaces)

# Email Configuration
EMAIL_FROM=your-email@gmail.com            # Sender (same as SMTP_USER)
EMAIL_FROM_NAME=Your Company Name          # Name that appears as sender
EMAIL_TO=where-you-receive@example.com     # ⭐ IMPORTANT: Email where YOU RECEIVE form messages
```

**Important:** 
- `SMTP_USER` = Your Gmail account that sends the emails
- `EMAIL_TO` = Email where YOU receive ALL messages from the form
- The user's email from the form is saved in `Reply-To` so you can respond directly

### 4. Test email sending (Recommended)

Before restarting the application, test that sending works:

```bash
cd src
npm run test:email
```

This command runs a test script that:
- ✅ Verifies environment variables
- ✅ Verifies SMTP connection
- ✅ Sends a test email
- ✅ Shows detailed process logs

**If the test fails:**
1. Verify that the app password is correct
2. Verify there are no spaces in `SMTP_PASS` in the `.env` file
3. Verify your internet connection
4. Try changing the port (587 or 465)

### 5. Restart the application

Once the test works, start the application:

```bash
make down
make start
```

To view logs in real-time:

```bash
make logs
```

### Demo Mode

If you don't configure the SMTP variables, the form will still work in **demo mode** (doesn't send real emails, just shows a success message).

### Troubleshooting

#### Email doesn't arrive

1. **Check container logs:**
   ```bash
   make logs
   ```

2. **Verify the test works:**
   ```bash
   cd src
   npm run test:email
   ```

3. **Common errors:**
   - `EAUTH`: Incorrect password → Check app password
   - `ETIMEDOUT`: Timeout → Check port and firewall
   - `ECONNECTION`: No connection → Check internet and DNS

4. **Check the `.env` file:**
   ```bash
   cat .env
   ```
   - There should be no spaces around the `=`
   - `SMTP_PASS` should not have spaces (e.g., `abcdefghijklmnop`)
   - Verify that `EMAIL_TO` is configured

#### View server logs

Logs show detailed information for each request:
- ✅ Field validation
- ✅ SMTP configuration used
- ✅ Send result (success or error)
- ✅ Message ID of sent email

## 🎯 NODE_ENV Configuration

The application has **completely different behaviors** depending on the `NODE_ENV` value in `src/.env`:

### Development Mode (`NODE_ENV=development`)
- ✅ **Automatic request logging** - See each request with method, path, status, and time
- ✅ **Detailed email logs** - Complete SMTP and Nodemailer debugging
- ✅ **Full stack traces** - Errors with all information
- ✅ **No cache** - CSS/JS changes are visible immediately
- ✅ **Hot reload** - Frontend changes reflected instantly (with Docker volume mount)
- ✅ **API error details** - Useful for debugging

### Production Mode (`NODE_ENV=production`)
- ✅ **Minimal logs** - Only essential information
- ✅ **No request logging** - Better performance
- ✅ **Aggressive caching (7 days)** - Optimized static files
- ✅ **Generic errors** - Doesn't expose internal details
- ✅ **Optimized performance** - No debug overhead

**📖 Full documentation:** See [`NODE_ENV.md`](NODE_ENV.md) for a detailed guide.

---

## 📦 Production Deployment

The project is configured for production with:

- ✅ Fixed Node.js version (20.10.0)
- ✅ Non-root user for security
- ✅ Configured health checks
- ✅ Asset compression
- ✅ Security headers (Helmet)
- ✅ Static file caching
- ✅ Logging with rotation
- ✅ Automatic restart
- ✅ Email sending with Nodemailer
- ✅ Volume mount for hot reload in development

### Environment Variables

Variables available in the `.env` file:

#### Server
- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Runtime environment (default: production)

#### SMTP (Gmail)
- `SMTP_HOST` - SMTP server host (default: smtp.gmail.com)
- `SMTP_PORT` - SMTP port (default: 587)
- `SMTP_SECURE` - Use SSL/TLS (default: false)
- `SMTP_USER` - Gmail email
- `SMTP_PASS` - Gmail app password

#### Email
- `EMAIL_FROM` - Sender email
- `EMAIL_FROM_NAME` - Sender name (default: Your Company)
- `EMAIL_TO` - Destination email to receive messages

## 🌍 Multi-Language Support

The landing page includes built-in support for multiple languages with automatic detection and persistent preferences.

### Available Languages

- 🇺🇸 **English** (`en`) - Default language
- 🇪🇸 **Spanish** (`es`) - Español

### Features

- ✅ **Automatic language detection** - Detects browser language on first visit
- ✅ **Language switcher** - Flag buttons (🇺🇸 🇪🇸) in the navbar
- ✅ **Persistent preferences** - Saves language choice in localStorage
- ✅ **Complete translation** - All content including form validation messages
- ✅ **Responsive design** - Language buttons adapt to mobile menu

### How It Works

When a user visits the site:

1. **First visit**: The system detects the browser's language (`navigator.language`)
   - If browser is in Spanish → Shows content in Spanish
   - Otherwise → Shows content in English

2. **Language selection**: User clicks a flag button (🇺🇸 or 🇪🇸)
   - Content updates instantly without page reload
   - Preference is saved to localStorage

3. **Return visits**: The saved preference is loaded automatically

### Customizing Translations

All translations are defined in a dedicated file: `src/website/assets/js/i18n.js`

This file contains:
- The `translations` object with all language strings
- i18n utility functions (`getTranslation`, `changeLanguage`, `initLanguage`, etc.)

```javascript
const translations = {
    en: {
        nav: {
            features: "Features",
            architecture: "Architecture",
            // ... more translations
        },
        hero: {
            title: "Lorem Ipsum Dolor Sit Amet",
            // ... more translations
        }
        // ... more sections
    },
    es: {
        nav: {
            features: "Características",
            architecture: "Arquitectura",
            // ... more translations
        }
        // ... more sections
    }
};
```

**To modify existing translations:**

1. Open `src/website/assets/js/i18n.js`
2. Find the `translations` object at the top of the file
3. Edit the text for the desired language
4. Save and refresh your browser (changes are instant in development mode)

**To add a new language:**

1. Open `src/website/assets/js/i18n.js`
2. Add a new language object to `translations`:
   ```javascript
   const translations = {
       en: { /* ... */ },
       es: { /* ... */ },
       fr: {  // New French translation
           nav: {
               features: "Fonctionnalités",
               // ... translate all keys
           }
       }
   };
   ```

2. Add a new flag button in `src/website/index.html`:
   ```html
   <button class="lang-btn" data-lang="fr" aria-label="Français" title="Français">
       🇫🇷
   </button>
   ```

3. Update CSS if needed in `src/website/assets/css/style.css`

**To add a new translatable element:**

1. Add the `data-i18n` attribute in HTML:
   ```html
   <h2 data-i18n="section.newTitle">Default Text</h2>
   ```

2. Add translations to the `translations` object:
   ```javascript
   en: {
       section: {
           newTitle: "New Section Title"
       }
   },
   es: {
       section: {
           newTitle: "Nuevo Título de Sección"
       }
   }
   ```

**For input placeholders:**

Use `data-i18n-placeholder` instead:
```html
<input data-i18n-placeholder="contact.form.namePlaceholder" placeholder="John Doe">
```

### Language Button Styling

The language buttons are designed to be discrete and non-intrusive. You can customize their appearance in `src/website/assets/css/style.css`:

```css
.lang-btn {
    /* Customize size, colors, opacity, etc. */
}
```

## 🎨 Customization

### Update the Logo

Replace the text logo in `src/website/index.html`:

```html
<div class="logo">
    <span class="logo-text">LOGO</span>
</div>
```

Or use an image:

```html
<div class="logo">
    <img src="assets/images/your-logo.png" alt="Your Logo" class="logo-image">
</div>
```

### Update Content

Edit the content in `src/website/index.html` to replace the lorem ipsum text with your actual content.

**Note:** If you're using the multi-language feature, remember to update translations in both languages in `src/website/assets/js/i18n.js`.

### Customize Colors

The main brand color is defined in `src/website/assets/css/style.css`. Search for `#de241c` (the red color) and replace it with your brand color.

### Customize Email Templates

Email templates are in `src/server.js`. Modify the HTML content in the `sendContactEmail` function.

## 🔒 Security

- Security headers configured with Helmet
- Non-root user in Docker container
- Alpine image (lightweight and secure)
- Content Security Policy implemented
- Health checks for monitoring

## 📝 License

MIT

## 👤 Author

Created in 2025 - Feel free to use this template for your projects!

