const express = require('express');
const http = require('http');
const { Server } = require("socket.io");
const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public')); // ضع ملف index.html داخل مجلد اسمه public

io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('offer', (data) => {
        // استقبال العرض من الضحية وإرساله لك (أو العكس حسب التصميم)
        socket.broadcast.emit('offer', { sdp: data.sdp });
    });

    socket.on('answer', (data) => {
        socket.broadcast.emit('answer', { sdp: data.sdp });
    });
});

server.listen(3000, () => {
    console.log('Server running on port 3000');
});
