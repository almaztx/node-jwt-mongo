const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const hdr = req.headers['authorization'];
  if (!hdr) return res.status(401).json({ msg: 'No token' });

  const token = hdr.split(' ')[1];          // "Bearer <token>"
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;                // пойдёт дальше в контроллеры
    next();
  } catch {
    res.status(403).json({ msg: 'Invalid token' });
  }
};