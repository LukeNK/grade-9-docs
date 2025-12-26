const express = require('express');
const fs = require('fs');
const app = express();

app.get('/', (req, res) => {
  res.redirect('/pages/grade_9.html')
});

app.use('/pages', express.static('pages'));

app.use('/assets', express.static('assets'));

app.listen(3000, () => {
  console.log('Server started');
})