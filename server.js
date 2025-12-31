const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('<h1>Мій захищений бекенд на Node.js працює!</h1>');
});

app.listen(port, () => {
  console.log(`Сервер запущено на http://localhost:${port}`);
});