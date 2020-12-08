const express = require('express');
const fs = require('fs');
const app = express();

app.get('/', (req, res) => {
  fs.readFile('pages/root.html', 'utf8', (err, data) =>
	{
		if (err) {res.send('The server has encountered an error'); console.log(err); return}
		res.send(data);
	})
});

app.use('/pages', express.static('pages'));

app.use('/assets', express.static('assets'));

app.listen(3000, () => {
  console.log('Server started');
});