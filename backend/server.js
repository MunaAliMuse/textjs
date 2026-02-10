const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const PUBLIC = path.join(__dirname, 'public');

// Portfolio data – Muna Ali Muuse, Full Stack (MERN)
const profile = {
  name: 'Muna Ali Muuse',
  title: 'Full Stack Developer (MERN)',
  email: 'xijaabo143@gmail.com',
  whatsapp: 'https://wa.me/252612345678',
  location: 'Somalia',
  bio: 'I am a Full Stack Developer specializing in React, Node.js, and MongoDB, building modern systems such as Tenant Management, Payment Systems, and Dashboards.',
  aboutMe: 'I am a Full Stack Developer working with the MERN Stack. I build Web Applications such as Apartment Management Systems, Tenant Systems, Login Systems, and Payment Dashboards. My goal is to create software that is simple, fast, and truly useful for businesses.',
  github: 'https://github.com/MunaAliMuse',
  linkedin: 'https://linkedin.com/in/yourusername',
};

// Skills by category (Frontend, Backend, Database, Tools)
const skills = [
  { category: 'Frontend', items: ['React', 'Tailwind CSS', 'HTML / CSS / JavaScript'] },
  { category: 'Backend', items: ['Node.js', 'Express'] },
  { category: 'Database', items: ['MongoDB'] },
  { category: 'Tools', items: ['Git & GitHub', 'Axios', 'JWT Auth', 'Google OAuth'] },
];

// Projects + links are in frontend only (backend ka saar)
function send(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
  res.end(JSON.stringify(data));
}

function sendOptions(res) {
  res.writeHead(204, {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end();
}

const server = http.createServer((req, res) => {
  if (req.method === 'OPTIONS') return sendOptions(res);

  const url = req.url;
  const method = req.method;

  if (url === '/api/profile' && method === 'GET') return send(res, 200, profile);
  if (url === '/api/skills' && method === 'GET') return send(res, 200, skills);

  if (url === '/api/contact' && method === 'POST') {
    let body = '';
    req.on('data', (chunk) => { body += chunk; });
    req.on('end', () => {
      try {
        const data = JSON.parse(body || '{}');
        console.log('Contact message:', data);
        send(res, 200, { success: true, message: 'Message received!' });
      } catch {
        send(res, 400, { success: false, message: 'Invalid JSON' });
      }
    });
    return;
  }

  // Frontend: serve portfolio page (GET / or /index.html only)
  if ((url === '/' || url === '/index.html') && method === 'GET') {
    const filePath = path.join(PUBLIC, 'index.html');
    fs.readFile(filePath, (err, data) => {
      if (err) { res.writeHead(500); res.end('Error'); return; }
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(PORT, () => {
  console.log(`Backend server running at http://localhost:${PORT}`);
});
