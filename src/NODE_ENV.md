# 🎯 NODE_ENV Configuration

The Landing Page Template has completely different behaviors depending on the `NODE_ENV` value in the `src/.env` file.

## 📖 Environment Variables

Edit `src/.env` and configure:

```bash
# For development
NODE_ENV=development

# For production
NODE_ENV=production
```

---

## 🔧 DEVELOPMENT Mode

**Activation:** `NODE_ENV=development` in `src/.env`

### Behavior

#### 🖥️ **Server**
- ✅ **Automatic Request Logging**: Each request shows:
  - Method (GET, POST, etc.)
  - Path
  - Status code (with colors: 🟢 2xx, 🟡 3xx, 🔴 4xx/5xx)
  - Response time in ms

  ```
  🟢 GET / - 200 (45ms)
  🟢 POST /api/contact - 200 (1240ms)
  🔴 GET /api/missing - 404 (12ms)
  ```

- ✅ **Detailed startup logs**:
  ```
  ╔════════════════════════════════════════╗
  ║      Landing Page Template            ║
  ╚════════════════════════════════════════╝

  🚀 Server running at http://localhost:3000
  📊 Environment: development
  📧 SMTP: ✅ Configured
  🔒 Security: Helmet enabled
  📦 Compression: Enabled
  📝 Request Logging: Enabled

  🔗 Available URLs:
     • Landing: http://localhost:3000/
     • Health:  http://localhost:3000/health
     • API:     http://localhost:3000/api/contact

  💡 Environment variables loaded from: /app/.env

  👀 Press Ctrl+C to stop the server
  ```

- ✅ **No cache for static files** - CSS/JS changes are visible immediately
- ✅ **Hot reload with Docker** - Frontend changes reflected instantly (no rebuild needed)

#### 📧 **Emails (Nodemailer)**
- ✅ **Full SMTP debug**: Shows all communication with SMTP server
- ✅ **Detailed logs** when sending emails:
  ```
  ╔════════════════════════════════════════╗
  ║   📨 NEW CONTACT REQUEST              ║
  ╚════════════════════════════════════════╝
  Timestamp: 2025-11-19T12:30:45.123Z
  Received data: { name: 'John', email: 'john@example.com', messageLength: 150 }
  ✓ Validation successful

  ========================================
  📧 SENDING EMAIL
  ========================================
  📨 Email configuration:
     From: "Your Company" <noreply@yourcompany.com>
     To: contact@yourcompany.com
     Reply-To: john@example.com

  ⏳ Sending email...

  ✅ EMAIL SENT SUCCESSFULLY
     Message ID: <abc123@smtp.gmail.com>
     Response: 250 OK
     Accepted: ["contact@yourcompany.com"]
     Rejected: []
  ========================================
  ```

#### ❌ **Errors**
- ✅ **Full stack traces** in console
- ✅ **Error details** in API responses:
  ```json
  {
    "success": false,
    "error": "Error sending message",
    "details": "EAUTH: Invalid credentials",
    "stack": "Error: EAUTH...\n    at Transport.sendMail..."
  }
  ```
- ✅ **Solution suggestions** for common SMTP errors

---

## 🚀 PRODUCTION Mode

**Activation:** `NODE_ENV=production` in `src/.env`

### Behavior

#### 🖥️ **Server**
- ✅ **Minimal logs**: Only essential info
  ```
  ✅ Landing page server running on port 3000 [production]
  📧 SMTP: configured
  ```

- ✅ **No request logging** - Doesn't show each request
- ✅ **Aggressive cache** (7 days) for static files → Better performance

#### 📧 **Emails (Nodemailer)**
- ✅ **No SMTP debug** - Faster, fewer logs
- ✅ **Simple logs**:
  ```
  ✅ Email sent: John <john@example.com> → contact@yourcompany.com
  ```

#### ❌ **Errors**
- ✅ **No stack traces** in console
- ✅ **Generic messages** to client:
  ```json
  {
    "success": false,
    "error": "Internal server error"
  }
  ```
- ✅ **Simple log** on server:
  ```
  ❌ Error sending email: EAUTH - Invalid credentials
  ```

---

## 🔄 Quick Comparison

| Feature | Development | Production |
|---------|-------------|------------|
| **Request Logging** | ✅ Detailed | ❌ Disabled |
| **SMTP Debug** | ✅ Enabled | ❌ Silent |
| **Email Logs** | 📝 Complete | 📝 Minimal |
| **Stack Traces** | ✅ Full | ❌ Hidden |
| **API Errors** | 🔍 Detailed | 🔒 Generic |
| **Static Cache** | ❌ No cache | ✅ 7 days |
| **Hot Reload** | ✅ Enabled (Docker) | ❌ Disabled |
| **Performance** | 🐢 Normal | 🚀 Optimized |
| **Security** | ⚠️ Debug visible | 🔒 Info hidden |

---

## 📋 Usage Examples

### For Local Development with Docker (Recommended)

1. **Edit `src/.env`:**
   ```bash
   NODE_ENV=development
   PORT=3000
   ```

2. **Start the server:**
   ```bash
   make start
   # or
   docker-compose up -d
   ```

3. **Edit files in `src/website/`** and refresh browser - changes appear instantly! ✨

4. **View detailed logs:**
   ```bash
   make logs
   ```

**Hot Reload works for:**
- ✅ HTML changes (`src/website/index.html`)
- ✅ CSS changes (`src/website/assets/css/style.css`)
- ✅ JavaScript changes (`src/website/assets/js/main.js`)
- ✅ Images and assets

**Rebuild required for:**
- ❌ Backend changes (`src/server.js`)
- ❌ Dependency changes (`src/package.json`)

### For Local Development without Docker

1. **Edit `src/.env`:**
   ```bash
   NODE_ENV=development
   PORT=3000
   ```

2. **Start the server:**
   ```bash
   cd src
   npm run dev
   ```

3. **View detailed logs** in the terminal

### For Production (Docker)

1. **Edit `src/.env`:**
   ```bash
   NODE_ENV=production
   PORT=3000
   ```

2. **Rebuild and restart:**
   ```bash
   make down
   make build
   make start
   ```

3. **Check logs:**
   ```bash
   make logs
   ```

### Testing Email Sending

The test script also respects `NODE_ENV`:

```bash
# Development: detailed logs
cd src
NODE_ENV=development npm run test:email

# Production: minimal logs
NODE_ENV=production npm run test:email
```

---

## 💡 Recommendations

### ✅ For Development
- Use `NODE_ENV=development`
- Helps debug problems
- See exactly what's happening
- Ideal for email testing
- Hot reload saves time (no rebuilds for frontend changes)

### ✅ For Production
- Use `NODE_ENV=production`
- Better performance
- More secure (doesn't expose internal details)
- Cleaner logs

### ⚠️ Important
- **NEVER** expose stack traces in production
- **ALWAYS** verify `NODE_ENV` before deploying
- Production logs are harder to debug, use monitoring tools

---

## 🔧 Troubleshooting

### How do I know which mode I'm in?

Check the logs when starting the server:

- **Development**: Large banner with details
- **Production**: Simple one-line message

### Can I change NODE_ENV without restarting?

No, you need to restart the server:

```bash
# Local development
Ctrl+C  # Stop
npm start  # Restart

# Docker
make restart
```

### Why aren't my HTML/CSS/JS changes showing?

**With Docker in development mode:**
- Changes should appear immediately (hot reload via volume mount)
- Make sure `NODE_ENV=development` in `src/.env`
- Try a hard refresh: `Ctrl+F5` or `Cmd+Shift+R`

**If still not working:**
```bash
make restart
```

### When do I need to rebuild?

**Rebuild required for:**
- Changes to `src/server.js` (backend)
- Changes to `src/package.json` 
- Adding/removing npm packages
- Changes to Dockerfile or docker-compose.yml

**No rebuild needed for:**
- HTML, CSS, JavaScript changes
- Image or asset changes
- Changes to `src/.env` (just restart)

**To rebuild:**
```bash
make down
make build
make start
```

### Where are these behaviors configured?

Everything is in `src/server.js`:
- Lines 12-14: `isDevelopment` / `isProduction` constants
- Line 22-32: Request logging middleware
- Line 54-58: Cache configuration
- Line 86-87: Nodemailer debug
- Lines 93-98, 102-110, etc.: Conditional logs
- Lines 296-310: Global error handler
- Lines 318-341: Startup message

---

## 📚 More Information

- See `env.example` for all available variables
- See `README.md` for general setup
- See Docker volume documentation for hot reload details

