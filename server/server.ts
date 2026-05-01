import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: { origin: '*' },
});

const rooms: Record<string, any> = {};

setInterval(() => {
  console.log('Loop started');

  for (const roomId in rooms) {
    console.log('ROOM ID:', roomId);

    const room = rooms[roomId];

    if (!room) {
      console.log('ROOM UNDEFINED');
      continue;
    }
  }
}, 3000);

io.on('connection', (socket) => {
  console.log('Conected:', socket.id);
  socket.on('join-room', ({ roomId, user }) => {
    socket.join(roomId);

    if (!rooms[roomId]) {
      rooms[roomId] = {};
    }

    socket.emit('room-state', {
      roomId: rooms[roomId],
    });

    socket.to(roomId).emit('user-joined', {
      id: socket.id,
    });
  });

  socket.on('disconnect', () => {
    console.log('Disconected:', socket.id);
  });
});

httpServer.listen(3000, () => {
  console.log('🚀 Server started in http://localhost:3000');
});
