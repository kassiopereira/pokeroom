import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

const app = express();
app.use(cors());
app.use(express.json());

const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: { origin: '*' },
});

const JWT_SECRET = 'super_secret_key';
const MAP_WIDTH = 600;
const MAP_HEIGHT = 400;
const POKEMON_SIZE = 72;
const MAX_POKEMONS = 5;



const users = [
  {
    id: 1,
    email: 'admin@email.com',
    password: bcrypt.hashSync('123456', 10),
    name: 'Admin',
  },
];

const rooms: Record<string, any> = {};

function authMiddleware(req: any, res: any, next: any) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      message: 'Token não informado',
    });
  }

  const [, token] = authHeader.split(' ');

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    req.user = decoded;

    next();
  } catch {
    return res.status(401).json({
      message: 'Token inválido',
    });
  }
}

app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const user = users.find((u) => u.email === email);

  if (!user) {
    return res.status(401).json({
      message: 'Credenciais inválidas',
    });
  }

  const passwordMatch = await bcrypt.compare(
    password,
    user.password
  );

  if (!passwordMatch) {
    return res.status(401).json({
      message: 'Credenciais inválidas',
    });
  }

  const token = jwt.sign(
    {
      sub: user.id,
      email: user.email,
      name: user.name,
    },
    JWT_SECRET,
    {
      expiresIn: '1d',
    }
  );

  return res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  });
});

app.get('/profile', authMiddleware, (req: any, res) => {
  return res.json({
    user: req.user,
  });
});

async function getRandomPokemon() {

  const pokemonId = Math.floor(Math.random() * 151) + 1;

  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${pokemonId}`
  );

  const data = await response.json();
  console.log(data.types)

  return {
    id: data.id,
    name: data.name,
    sprite: data.sprites.front_default,
    types: data.types
  };
}

async function spawnPokemon(roomId: string) {

  const pokemonData = await getRandomPokemon();

  const id = crypto.randomUUID();

  const pokemon = {
    id,
    pokemonId: pokemonData.id,
    name: pokemonData.name,
    sprite: pokemonData.sprite,
    types:pokemonData.types[0].type.name,

    x: Math.floor(Math.random() * (MAP_WIDTH - 72)),
    y: Math.floor(Math.random() * (MAP_HEIGHT - 50)),
  };

  if (!rooms[roomId].pokemons) {
    rooms[roomId].pokemons = {};
  }

  rooms[roomId].pokemons[id] = pokemon;

  io.to(roomId).emit(
    'pokemon-spawned',
    pokemon
  );
}

setInterval(() => {
  for (const roomId in rooms) {
    const room = rooms[roomId];

    if (!room) continue;

    const count = Object.keys(room.pokemons || {}).length;

    if (count < MAX_POKEMONS) {
      spawnPokemon(roomId);
    }
  }
}, 3000);

io.use((socket, next) => {
  const token = socket.handshake.auth['token'];

  if (!token) {
    return next(new Error('Token não informado'));
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    socket.data.user = decoded;

    next();
  } catch {
    next(new Error('Token inválido'));
  }
});


io.on('connection', (socket) => {
  console.log('Connected:', socket.id);

  socket.on('join-room', ({ roomId }) => {

    const user = socket.data.user;

    socket.join(roomId);

    if (!rooms[roomId]) {
      rooms[roomId] = {
        players: {},
        pokemons: {},
      };
    }

    if (
      Object.keys(rooms[roomId].pokemons).length === 0
    ) {
      for (let i = 0; i < 3; i++) {
        spawnPokemon(roomId);
      }
    }

    rooms[roomId].players[socket.id] = {
      id: user.sub,
      name: user.name,
      email: user.email,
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
    console.log('Disconnected:', socket.id);

    for (const roomId in rooms) {
      if (rooms[roomId].players[socket.id]) {
        delete rooms[roomId].players[socket.id];

        io.to(roomId).emit(
          'user-left',
          socket.id
        );
      }
    }
  });
});

httpServer.listen(3000, () => {
  console.log(
    '🚀 Server started in http://localhost:3000'
  );
});