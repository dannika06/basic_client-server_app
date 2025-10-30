const express = require('express');
const app = express();
const PORT = process.env.PORT || 3100

// enable JSON body parsing
app.use(express.json());

app.get('/', (req, res) => {
  res.send(`
    <h1>Home</h1>
    <p>Welcome to the Home page.</p>
    <p><a href="/about">About</a> | <a href="/contact">Contact</a></p>
  `);
});

app.get('/about', (req, res) => {
  res.send(`
    <h1>About</h1>
    <p>This is a basic Express.js server for Week 2.</p>
    <p><a href="/">Home</a> | <a href="/contact">Contact</a></p>
  `);
});

app.get('/contact', (req, res) => {
  res.send(`
    <h1>Contact</h1>
    <p>Contact us at <a href="mailto:hello@example.com">hello@example.com</a></p>
    <p><a href="/">Home</a> | <a href="/about">About</a></p>
  `);
});

// Add Item API routes
const path = require('path');
const ItemModel = require('./models/Item');
const PersonModel = require('./models/Person');
const CityModel = require('./models/City');

// list all items
app.get('/api/items', (req, res) => {
  res.json(ItemModel.findAll());
});

// get single item
app.get('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const item = ItemModel.findById(id);
  if (!item) return res.status(404).json({ error: 'Item not found' });
  res.json(item);
});

// create item
app.post('/api/items', (req, res) => {
  const { name, description } = req.body;
  if (!name) return res.status(400).json({ error: 'name is required' });
  const item = ItemModel.create(name, description || '');
  res.status(201).json(item);
});

// update item
app.put('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { name, description } = req.body;
  const updated = ItemModel.update(id, name, description);
  if (!updated) return res.status(404).json({ error: 'Item not found' });
  res.json(updated);
});

// --- People API routes ---

// list all people
app.get('/api/people', (req, res) => {
  res.json(PersonModel.findAll());
});

// get single person
app.get('/api/people/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const p = PersonModel.findById(id);
  if (!p) return res.status(404).json({ error: 'Person not found' });
  res.json(p);
});

// create person
app.post('/api/people', (req, res) => {
  const { name, age } = req.body;
  if (!name) return res.status(400).json({ error: 'name is required' });
  const numericAge = age !== undefined ? parseInt(age, 10) : null;
  const person = PersonModel.create(name, numericAge);
  res.status(201).json(person);
});

// update person
app.put('/api/people/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { name, age } = req.body;
  const numericAge = age !== undefined ? parseInt(age, 10) : undefined;
  const updated = PersonModel.update(id, name, numericAge);
  if (!updated) return res.status(404).json({ error: 'Person not found' });
  res.json(updated);
});

// delete person
app.delete('/api/people/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const removed = PersonModel.delete(id);
  if (!removed) return res.status(404).json({ error: 'Person not found' });
  res.json(removed);
});

// --- Cities API routes ---

// list all cities
app.get('/api/cities', (req, res) => {
  res.json(CityModel.findAll());
});

// get single city
app.get('/api/cities/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const c = CityModel.findById(id);
  if (!c) return res.status(404).json({ error: 'City not found' });
  res.json(c);
});

// create city
app.post('/api/cities', (req, res) => {
  const { name, capital, population } = req.body;
  if (!name) return res.status(400).json({ error: 'name is required' });
  const numericPop = population !== undefined ? parseInt(population, 10) : null;
  const city = CityModel.create(name, capital, numericPop);
  res.status(201).json(city);
});

// update city
app.put('/api/cities/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { name, capital, population } = req.body;
  const numericPop = population !== undefined ? parseInt(population, 10) : undefined;
  const updated = CityModel.update(id, name, capital, numericPop);
  if (!updated) return res.status(404).json({ error: 'City not found' });
  res.json(updated);
});

// delete city
app.delete('/api/cities/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const removed = CityModel.delete(id);
  if (!removed) return res.status(404).json({ error: 'City not found' });
  res.json(removed);
});

// serve static React build and fallback (unchanged)
app.use(express.static(path.join(__dirname, 'client', 'build')));

// if a file isn't matched by server routes or static assets, serve index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client', 'build', 'index.html'));
});

app.listen(PORT, () => console.log(`Server listening at http://localhost:${PORT}`));
