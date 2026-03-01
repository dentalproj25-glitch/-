const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// توجيه المستخدم لملف الواجهة الأمامية
app.use(express.static(path.join(__dirname, 'public')));

io.on('connection', (socket) => {
    console.log('مستخدم جديد اتصل بنا!');

    // استقبال الرسالة من مستخدم
    socket.on('chat message', (msg) => {
        // إرسال الرسالة لكل المتصلين
        io.emit('chat message', msg);
    });

    socket.on('disconnect', () => {
        console.log('أحد المستخدمين غادر الدردشة');
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`السيرفر يعمل على المنفذ: ${PORT}`);
});