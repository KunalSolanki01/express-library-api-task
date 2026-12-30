// Tasks 2, 3 and 4: write your code here

const express = require('express');

const books = require('../data/books')
const router = express.Router();


router.get('/',(req,res)=>{
    const author = req.query.author
    if(author){
        const book = books.filter(b => b.author.toLowerCase() === author.toLowerCase())
        return res.json(book)
    }
    return res.json(books)
})

router.get('/:id', (req, res) => {
    const id = req.params.id
    const book = books.find(b => b.id == id)
    if(!book) res.status(404).json('Book not found')
    return res.json(book)
})

module.exports = router