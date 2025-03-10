const login = (req, res) => {
    const { username, password } = req.body;
  
    if (username === 'user' && password === 'user123') {
      res.json({ role: 'user' });
    } else if (username === 'admin' && password === 'admin123') {
      res.json({ role: 'admin' });
    } else {
      res.status(401).json({ error: 'Invalid credentials' });
    }
  };
  
  module.exports = { login };