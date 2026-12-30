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

router.post('/',(req,res)=>{
    const id = books.length+1;
    const {title, author, year} = req.body
    if(!title || !author || !year) res.status(401).json("path missing")
    return res.status(201).json({...req.body,id})
})

router.put('/:id',(req,res)=>{
    const id = req.params.id
    const book = books.find(b=>b.id == id)
    if(!book) res.status(404).json('Book not found')
    const {title, author, year} = req.body
    book.title = title
    book.author = author
    book.year = year
    return res.json(book)
})

router.delete('/:id',(req, res)=>{
    const id = req.params.id
    const book = books.find(b=>b.id == id)
    if(!book) res.status(404).json('Book not found')
    const newbook = books.filter(b=> b.id != id)
    return res.json(newbook)
})

module.exports = router