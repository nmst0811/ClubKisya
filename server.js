import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import path from 'path';
import { fileURLToPath } from 'url';
import open from 'open';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 80;

let sendTrainId1 = 0;
let sendTrainId2 = 0;
let sendInfoTime = 0;
let sendMarqueeText = "ただいま運転体験は 0分 ほどの待ち時間でご案内しています。";

io.on('connection', (socket) => {
    console.log('Client connected');
    
    // 初回接続時に現在の状態を送信
    socket.emit('StoCnewTrainId1', sendTrainId1);
    socket.emit('StoCnewTrainId2', sendTrainId2);
    socket.emit('StoCnewInfoTime', sendInfoTime);
    socket.emit('StoCnewMarqueeText', sendMarqueeText);

    socket.on('disconnect', () => {
        console.log('Client disconnected');
    });

    socket.on('CtoSnewTrainId1', (trainId1) => {
        console.log('newTrainId1:', trainId1);
        sendTrainId1 = trainId1;
        io.emit('StoCnewTrainId1', trainId1);
    });

    socket.on('CtoSnewTrainId2', (trainId2) => {
        console.log('newTrainId2:', trainId2);
        sendTrainId2 = trainId2;
        io.emit('StoCnewTrainId2', trainId2);
    });

    socket.on('CtoSnewInfoTime', (infoTime) => {
        console.log('newInfoTime:', infoTime);
        sendInfoTime = infoTime;
        io.emit('StoCnewInfoTime', infoTime);
    });

    socket.on('CtoSnewMarqueeText', (marqueeText) => {
        console.log('newMarqueeText:', marqueeText);
        sendMarqueeText = marqueeText;
        io.emit('StoCnewMarqueeText', marqueeText);
    });
});

// publicフォルダを静的ファイルのルートとして設定
app.use(express.static(path.join(__dirname, 'public')));

server.listen(PORT, async () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    const targetUrl = `http://localhost:${PORT}/mainDisplay.html`;
    console.log(`Opening browser: ${targetUrl}`);
    try {
        await open(targetUrl);
    } catch (err) {
        console.error('Failed to open browser automatically:', err);
    }
});
