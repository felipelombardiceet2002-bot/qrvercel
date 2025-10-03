import jwt from 'jsonwebtoken';

const SECRET = 'supersecretkey';
const users = [
  { username: 'user1', password: '1234' },
  { username: 'user2', password: 'abcd' }
];

export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).send('Method Not Allowed');
  
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ error: 'Credenciais inválidas' });

  const token = jwt.sign({ username }, SECRET, { expiresIn: '10m' });
  res.status(200).json({ token });
}
