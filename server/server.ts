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
const MAP_WIDTH = 600;
const MAP_HEIGHT = 400;
const MAX_POKEMONS = 5;

function spawnPokemon(roomId: string) {
  const id = crypto.randomUUID();

  const pokemon = {
    id,
    name: ['pikachu', 'charmander', 'bulbasaur'][Math.floor(Math.random() * 3)],
    x: Math.floor(Math.random() * MAP_WIDTH - 10),
    y: Math.floor(Math.random() * MAP_HEIGHT - 10),
  };

  if (!rooms[roomId].pokemons) {
    rooms[roomId].pokemons = {};
  }

  rooms[roomId].pokemons[id] = pokemon;

  io.to(roomId).emit('pokemon-spawned', pokemon);
}

setInterval(() => {
  console.log('Loop started');

  for (const roomId in rooms) {
    console.log('ROOM ID:', roomId);

    const room = rooms[roomId];

    if (!room) {
      console.log('ROOM UNDEFINED');
      continue;
    }

    const count = Object.keys(room.pokemons || {}).length;

    console.log('POKEMONS COUNT:', count);

    if (count < MAX_POKEMONS) {
      console.log('Adding POKEMON');
      spawnPokemon(roomId);
    }
  }
}, 3000);

io.on('connection', (socket) => {
  console.log('Conected:', socket.id);
  socket.on('join-room', ({ roomId, user }) => {
    socket.join(roomId);

    if (!rooms[roomId]) {
      rooms[roomId] = {
        players: {},
        pokemons: {},
      };
    }

    if (Object.keys(rooms[roomId].pokemons).length === 0) {
      for (let i = 0; i < 3; i++) {
        spawnPokemon(roomId);
      }
    }

    rooms[roomId].players[socket.id] = {
      ...user,
      x: 0,
      y: 0,
    };

    socket.emit('room-state', {
      players: rooms[roomId].players,
      pokemons: rooms[roomId].pokemons,
    });

    socket.to(roomId).emit('user-joined', {
      id: socket.id,
      user: rooms[roomId].players[socket.id],
    });
  });

  socket.on('move', ({ roomId, x, y }) => {
    if (!rooms[roomId]?.players[socket.id]) return;

    rooms[roomId].players[socket.id].x = x;
    rooms[roomId].players[socket.id].y = y;

    io.to(roomId).emit('player-moved', {
      id: socket.id,
      x,
      y,
    });
  });

  socket.on('disconnect', () => {
    console.log('Disconected:', socket.id);

    for (const roomId in rooms) {
      if (rooms[roomId].players[socket.id]) {
        delete rooms[roomId].players[socket.id];
        io.to(roomId).emit('user-left', socket.id);
      }
    }
  });
});

httpServer.listen(3000, () => {
  console.log('🚀 Server started in http://localhost:3000');
});
