import dns from 'dns';
import express from 'express';
import { connectDB } from './lib/connect.js';

// 1. Force Node to use Cloudflare DNS before MongoDB tries to connect
dns.setServers(['1.1.1.1', '1.0.0.1']);

const app = express();

connectDB();

app.get('/', (req, res) => {
  res.send('Hello World');
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
console.log("xyz")