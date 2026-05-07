const express = require('express');
const app = express();

app.use(express.json());

let users = [
  { id: 1, name: "John" },
  { id: 2, name: "Sara" }
];

app.get('/users', (req, res) => {
  res.json(users);
});

app.post('/users', (req, res) => {
  users.push(req.body);
  res.json(users);
});

app.put('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);

  users = users.map(user =>
    user.id === id ? req.body : user
  );

  res.json(users);
});

app.delete('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);

  users = users.filter(user => user.id !== id);

  res.json(users);
});

app.listen(1000, () => {
  console.log("Server running on port 1000");
});
