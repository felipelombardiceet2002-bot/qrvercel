import jwt from 'jsonwebtoken';
import QRCode from 'qrcode';

const SECRET = 'supersecretkey';

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).send('Method Not Allowed');

  const token = req.query.token;
  try {
    const payload = jwt.verify(token, SECRET);
    const qrData = JSON.stringify({ user: payload.username, timestamp: Date.now() });
    const qrImage = await QRCode.toBuffer(qrData);
    res.setHeader('Content-Type', 'image/png');
    res.send(qrImage);
  } catch {
    res.status(401).send('Token inválido');
  }
}
