const express = require('express');
const nodemailer = require('nodemailer');
const helmet = require('helmet');
const compression = require('compression');
const path = require('path');

// Load environment variables from src/.env (development) or /app/.env (Docker)
require('dotenv').config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';
const isDevelopment = NODE_ENV === 'development';
const isProduction = NODE_ENV === 'production';

// Log de inicio según el entorno
if (isDevelopment) {
  console.log('\n🔧 DEVELOPMENT MODE - Detailed logging enabled');
}

// Middleware de logging de requests (solo en desarrollo)
if (isDevelopment) {
  app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
      const duration = Date.now() - start;
      const statusColor = res.statusCode >= 400 ? '🔴' : res.statusCode >= 300 ? '🟡' : '🟢';
      console.log(`${statusColor} ${req.method} ${req.path} - ${res.statusCode} (${duration}ms)`);
    });
    next();
  });
}

// Middlewares de seguridad
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      scriptSrcAttr: ["'none'"], // No permitir onclick inline (ya no lo usamos)
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'"], // Para fetch/ajax
    },
  },
}));

// Compresión de assets
app.use(compression());

// Parse JSON bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware para deshabilitar caché completamente
app.use((req, res, next) => {
  res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.set('Pragma', 'no-cache');
  res.set('Expires', '0');
  next();
});

// Servir archivos estáticos SIN caché
app.use(express.static(path.join(__dirname, 'website'), {
  maxAge: 0,
  etag: false,
  lastModified: false
}));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});

// ════════════════════════════════════════════════════════════════
// 📧 FUNCIONES DE EMAIL
// ════════════════════════════════════════════════════════════════

/**
 * Crea el transporter de Nodemailer
 * @returns {Object|null} Transporter o null si no hay configuración
 */
const createTransporter = () => {
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (!smtpUser || !smtpPass) {
    if (isDevelopment) {
      console.warn('⚠️  SMTP credentials not configured. Email sending will be simulated.');
    }
    return null;
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
    // Debug automático en desarrollo, silencioso en producción
    logger: isDevelopment,
    debug: isDevelopment
  });
};

/**
 * Valida los datos del formulario de contacto
 * @param {string} name - Nombre del usuario
 * @param {string} email - Email del usuario
 * @param {string} message - Mensaje del usuario
 * @returns {Object} { valid: boolean, error: string|null }
 */
const validateContactData = (name, email, message) => {
  // Validate required fields
  if (!name || !email || !message) {
    return {
      valid: false,
      error: 'All fields are required'
    };
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return {
      valid: false,
      error: 'Invalid email'
    };
  }

  // Validate name length (minimum 2 characters)
  if (name.trim().length < 2) {
    return {
      valid: false,
      error: 'Name must be at least 2 characters'
    };
  }

  // Validate message length (minimum 10 characters)
  if (message.trim().length < 10) {
    return {
      valid: false,
      error: 'Message must be at least 10 characters'
    };
  }

  return { valid: true, error: null };
};

/**
 * Construye el template HTML del email
 * @param {string} name - Nombre del usuario
 * @param {string} email - Email del usuario
 * @param {string} message - Mensaje del usuario
 * @returns {Object} { text: string, html: string }
 */
const buildEmailTemplate = (name, email, message) => {
  const text = `
New Contact Form Message

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

👤 NAME:
${name}

📧 EMAIL:
${email}

💬 MESSAGE:
${message}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📅 Date: ${new Date().toLocaleString('en-US')}
  `.trim();

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #de241c 0%, #b51d16 100%); 
              color: white; padding: 20px; border-radius: 8px 8px 0 0; }
    .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
    .field { margin-bottom: 20px; }
    .label { font-weight: bold; color: #de241c; margin-bottom: 5px; }
    .value { background: white; padding: 12px; border-radius: 4px; 
             border-left: 3px solid #de241c; }
    .footer { text-align: center; margin-top: 20px; color: #999; font-size: 12px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h2 style="margin:0;">📨 New Contact Message</h2>
      <p style="margin:5px 0 0 0;">Landing Page</p>
    </div>
    <div class="content">
      <div class="field">
        <div class="label">👤 Name:</div>
        <div class="value">${name}</div>
      </div>
      <div class="field">
        <div class="label">📧 Email:</div>
        <div class="value"><a href="mailto:${email}">${email}</a></div>
      </div>
      <div class="field">
        <div class="label">💬 Message:</div>
        <div class="value">${message.replace(/\n/g, '<br>')}</div>
      </div>
      <div class="footer">
        📅 ${new Date().toLocaleString('en-US')}
      </div>
    </div>
  </div>
</body>
</html>
  `.trim();

  return { text, html };
};

/**
 * Envía un email de contacto
 * @param {string} name - Nombre del usuario
 * @param {string} email - Email del usuario
 * @param {string} message - Mensaje del usuario
 * @returns {Promise<Object>} Resultado del envío
 */
const sendContactEmail = async (name, email, message) => {
  const transporter = createTransporter();

  // Demo mode
  if (!transporter) {
    if (isDevelopment) {
      console.log('\n🔵 DEMO MODE - Email simulated (SMTP not configured)');
      console.log('   To send real emails, configure SMTP variables in .env');
    }
    return {
      success: true,
      demo: true,
      message: 'Message received (demo mode)'
    };
  }

  // Email configuration
  const emailFrom = process.env.EMAIL_FROM || process.env.SMTP_USER;
  const emailFromName = process.env.EMAIL_FROM_NAME || 'Landing Page';
  const emailTo = process.env.EMAIL_TO || process.env.SMTP_USER;

  const { text, html } = buildEmailTemplate(name, email, message);

  const mailOptions = {
    from: `"${emailFromName}" <${emailFrom}>`,
    to: emailTo,
    replyTo: email,
    subject: `New contact message from ${name}`,
    text,
    html
  };

  if (isDevelopment) {
    console.log('\n========================================');
    console.log('📧 SENDING EMAIL');
    console.log('========================================');
    console.log(`   From: "${emailFromName}" <${emailFrom}>`);
    console.log(`   To: ${emailTo}`);
    console.log(`   Reply-To: ${email}`);
    console.log('');
  }

  try {
    const info = await transporter.sendMail(mailOptions);

    if (isDevelopment) {
      console.log('✅ EMAIL SENT SUCCESSFULLY');
      console.log(`   Message ID: ${info.messageId}`);
      console.log(`   Response: ${info.response}`);
      console.log('========================================\n');
    } else {
      console.log(`✅ Email sent: ${name} <${email}> → ${emailTo}`);
    }

    return {
      success: true,
      messageId: info.messageId,
      message: 'Message sent successfully!'
    };
  } catch (error) {
    if (isDevelopment) {
      console.error('\n❌ ERROR SENDING EMAIL');
      console.error(`   Error: ${error.message}`);
      console.error(`   Code: ${error.code}`);

      // Suggestions based on error type
      if (error.code === 'EAUTH') {
        console.error('   💡 Solution: Verify that the app password is correct');
      } else if (error.code === 'ETIMEDOUT' || error.code === 'ECONNECTION') {
        console.error('   💡 Solution: Check your internet connection and firewall');
      }
      console.error('========================================\n');
    } else {
      console.error(`❌ Error sending email: ${error.code} - ${error.message}`);
    }

    throw error;
  }
};

// ════════════════════════════════════════════════════════════════
// 🌐 API ENDPOINTS
// ════════════════════════════════════════════════════════════════

/**
 * Endpoint para el formulario de contacto
 * POST /api/contact
 * Body: { name: string, email: string, message: string }
 */
app.post('/api/contact', async (req, res) => {
  if (isDevelopment) {
    console.log('\n╔════════════════════════════════════════╗');
    console.log('║   📨 NEW CONTACT REQUEST              ║');
    console.log('╚════════════════════════════════════════╝');
    console.log('Timestamp:', new Date().toISOString());
  }
  
  const { name, email, message } = req.body;

  if (isDevelopment) {
    console.log('Received data:', { 
      name, 
      email, 
      messageLength: message?.length 
    });
  }

  // Validate data
  const validation = validateContactData(name, email, message);
  if (!validation.valid) {
    if (isDevelopment) {
      console.log(`❌ Validation failed: ${validation.error}`);
    }
    return res.status(400).json({ 
      success: false, 
      error: validation.error
    });
  }

  if (isDevelopment) {
    console.log('✓ Validation successful');
  }

  // Send email
  try {
    const result = await sendContactEmail(name, email, message);
    return res.json(result);
  } catch (error) {
    return res.status(500).json({ 
      success: false, 
      error: 'Error sending message. Please try again later.',
      details: isDevelopment ? error.message : undefined,
      stack: isDevelopment ? error.stack : undefined
    });
  }
});

// Global error handler (must go after all routes)
app.use((err, req, res, next) => {
  if (isDevelopment) {
    console.error('\n❌ UNHANDLED ERROR:');
    console.error(err);
  } else {
    console.error(`❌ Error: ${err.message}`);
  }

  res.status(err.status || 500).json({
    success: false,
    error: isProduction ? 'Internal server error' : err.message,
    stack: isDevelopment ? err.stack : undefined
  });
});

// Serve index.html for all non-API routes (must go at the end)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'website', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  if (isDevelopment) {
    // Detailed log in development
    console.log('\n╔════════════════════════════════════════╗');
    console.log('║      Landing Page Template            ║');
    console.log('╚════════════════════════════════════════╝');
    console.log(`\n🚀 Server running at http://localhost:${PORT}`);
    console.log(`📊 Environment: ${NODE_ENV}`);
    console.log(`📧 SMTP: ${process.env.SMTP_USER ? '✅ Configured' : '⚠️  Not configured (demo mode)'}`);
    console.log(`🔒 Security: Helmet enabled`);
    console.log(`📦 Compression: Enabled`);
    console.log(`📝 Request Logging: Enabled`);
    console.log(`\n🔗 Available URLs:`);
    console.log(`   • Landing: http://localhost:${PORT}/`);
    console.log(`   • Health:  http://localhost:${PORT}/health`);
    console.log(`   • API:     http://localhost:${PORT}/api/contact`);
    console.log(`\n💡 Environment variables loaded from: ${path.join(__dirname, '.env')}`);
    console.log(`\n👀 Press Ctrl+C to stop the server\n`);
  } else {
    // Simple log in production
    console.log(`✅ Landing page server running on port ${PORT} [${NODE_ENV}]`);
    console.log(`📧 SMTP: ${process.env.SMTP_USER ? 'configured' : 'demo mode'}`);
  }
});
