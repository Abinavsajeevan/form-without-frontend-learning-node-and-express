const express = require('express');
const path = require('path');

const app = express();

app.use(express.urlencoded({extended : true}));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.get('/', (req, res) => {
    res.render('form');
})

app.post('/submit', (req, res) => {
    const {name, email, message} = req.body;

   if (!name || !email || !message) {
    return res.status(400).send('All fields are required.');
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).send('Invalid email format.');
  }

  res.render('success', {name, email, message})
})

app.listen(8002, () => {
    console.log('sucess')
})