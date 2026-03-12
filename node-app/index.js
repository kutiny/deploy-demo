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
        env: process.env,
    });
});

app.listen(PORT, () => {
    process.stdout.write(`Listening :${PORT}`);
});

