// Tasks 1, 3, 4, 5 and 6: write your code here

const express = require('express');
const app = express();
const port = 3000;
const book = require('./routes/bookRoutes')
const logger = require('./middleware/logger')

app.get('/', (req, res) => res.send('Welcome to the Book Server'));

app.use(logger)
app.use(express.json())
app.use('/books',book)

app.listen(port, () => console.log(`App listening on port ${port}!`));

module.exports = app