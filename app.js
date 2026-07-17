const express = require("express");
const os = require("os");
const app = express();

const PORT = process.env.PORT || 8080;

// Beanstalk sets environment variables — this shows how to use them
const ENV_NAME = process.env.ENV_NAME || "local";
const APP_VERSION = process.env.APP_VERSION || "1.0.0";

app.use(express.json());

// Landing page
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Elastic Beanstalk Demo</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          background: linear-gradient(135deg, #232526, #414345);
          color: #f5f5f5;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .container {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 16px;
          padding: 48px;
          max-width: 600px;
          width: 90%;
          text-align: center;
        }
        h1 { font-size: 2rem; margin-bottom: 8px; }
        .badge {
          display: inline-block;
          background: #ff9900;
          color: #000;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
          margin-bottom: 24px;
        }
        .info { text-align: left; margin-top: 24px; }
        .info-row {
          display: flex;
          justify-content: space-between;
          padding: 12px 0;
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }
        .label { color: #aaa; }
        .value { color: #ff9900; font-weight: 600; }
        .endpoints { margin-top: 32px; text-align: left; }
        .endpoints a {
          display: block;
          color: #ff9900;
          margin: 8px 0;
          text-decoration: none;
        }
        .endpoints a:hover { text-decoration: underline; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>🚀 Elastic Beanstalk Demo</h1>
        <span class="badge">RUNNING ON AWS</span>
        <p>This app is deployed on AWS Elastic Beanstalk.</p>

        <div class="info">
          <div class="info-row">
            <span class="label">Environment</span>
            <span class="value">${ENV_NAME}</span>
          </div>
          <div class="info-row">
            <span class="label">Version</span>
            <span class="value">${APP_VERSION}</span>
          </div>
          <div class="info-row">
            <span class="label">Hostname</span>
            <span class="value">${os.hostname()}</span>
          </div>
          <div class="info-row">
            <span class="label">Platform</span>
            <span class="value">${os.platform()} ${os.arch()}</span>
          </div>
          <div class="info-row">
            <span class="label">Node Version</span>
            <span class="value">${process.version}</span>
          </div>
        </div>

        <div class="endpoints">
          <h3>Try these endpoints:</h3>
          <a href="/health">/health — Health check</a>
          <a href="/info">/info — Instance info (JSON)</a>
          <a href="/env">/env — Environment config</a>
        </div>
      </div>
    </body>
    </html>
  `);
});

// Health check — Beanstalk pings this to know your app is alive
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    uptime: `${Math.floor(process.uptime())}s`
  });
});

// Instance info — shows this is running on a real cloud instance
app.get("/info", (req, res) => {
  res.json({
    hostname: os.hostname(),
    platform: os.platform(),
    arch: os.arch(),
    cpus: os.cpus().length,
    totalMemory: `${Math.round(os.totalmem() / 1024 / 1024)}MB`,
    freeMemory: `${Math.round(os.freemem() / 1024 / 1024)}MB`,
    nodeVersion: process.version
  });
});

// Show environment variables (safe ones only)
app.get("/env", (req, res) => {
  res.json({
    ENV_NAME,
    APP_VERSION,
    PORT,
    region: process.env.AWS_REGION || "not set",
    note: "These are set in .ebextensions or the Beanstalk console"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${ENV_NAME}`);
});