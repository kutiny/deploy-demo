try {
    process.loadEnvFile();
} catch(_) {
    process.stdout.write('Error loading .env file');
}

import express from 'express';
const app = express();

const PORT = process.env.PORT || 8080;
app.get('/', (_, res) => {
    return res.json({
        message: 'Hello World',
        hostname: process.env.HOSTNAME,
    });
});

app.get('/fail', (_, res) => {
    // Unhandled Promise Rejection
    new Promise((__, reject) => {
        setTimeout(reject(), 500);
    });
    return res.send('try again, now');
});

app.listen(PORT, () => {
    process.stdout.write(`Listening :${PORT}\n`);
});

