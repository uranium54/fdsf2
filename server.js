const express = require('express');
const http = require('http');
const { Server } = require("socket.io");
const fs = require('fs');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

// مجلد لحفظ الفيديوهات
const RECORDINGS_DIR = 'recordings';
if (!fs.existsSync(RECORDINGS_DIR)) {
    fs.mkdirSync(RECORDINGS_DIR);
}

io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // استقبال بيانات الفيديو
    socket.on('video-stream', (data) => {
        const filePath = path.join(RECORDINGS_DIR, `${Date.now()}.webm`);
        fs.writeFile(filePath, data, (err) => {
            if (err) {
                console.error('Error saving video:', err);
            } else {
                console.log(`Video saved: ${filePath}`);
            }
        });
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
