const express = require('express');
const app = express();
const path = require('path');
const cors = require('cors');
const mongoose = require('mongoose');
const Note = require('./models/note');
const fs = require('fs');
const multer = require('multer');
const {v4: uuid} = require('uuid');
const methodOverride = require('method-override');

mongoose.connect('mongodb://localhost:27017/Remarques')
    .then(() => {
        console.log('Mongoose connected to mongodb successfuly :)');
    })
    .catch(e => {
        console.log('The connection between mongoose and mongodb failed :( ', e);
    })

app.use(express.static(path.join(__dirname, 'public')));
app.use(cors());
app.use(express.urlencoded({extended: true}))
app.use(express.json());
app.use(methodOverride('_method'));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '/views'));

// REST APIs for Notes app

// GET /notes - read all the notes with their info
app.get('/notes', async(req, res) => {
    const findAllNotes = await Note.find({});
    res.send(findAllNotes);
})

// POST /notes - create a note
app.post('/notes', async(req, res) => {
    const {title, description} = req.body;
    console.log('json description: ' + JSON.stringify(description.content));
    console.log('description: ' + description.content.map(mp => mp.content))
    const contentDescription = description.content;
    const newNote = new Note({title, description: contentDescription});
    console.log('new note: ' + newNote);
    await newNote.save();
    const navPath = '/notes';
    res.send(navPath);
})

// GET /notes/:id - to get a single note info
app.get('/notes/:id', async(req, res) => {
    const {id} = req.params;
    const findSingleNote = await Note.findById(id);
    res.send(findSingleNote);
})

// PUT /notes/:id - to update a single note info with method that replaces the existing id matched row and places a new one with updated data
app.put('/notes/:id', async(req, res) => {
    const {id} = req.params;
    const {title, description} = req.body;
    const updateNote = await Note.findByIdAndUpdate(id, {$set: {title: title, description: description}}, {new: true, runValidators: true});
    console.log('PUT method update: ' + updateNote);
    const navPath = '/notes';
    res.send(navPath);
})

// DELETE /notes/:id - to delete a note
app.delete('/notes/:id', async(req, res) => {
    const {id} = req.params;
    const deleteNote = await Note.findByIdAndDelete(id);
    console.log('deleted note: ' + deleteNote);
    const navPath = '/notes';
    res.send(navPath);
})

app.listen(3000, () => {
    console.log('Backend listening on port 3000');
})