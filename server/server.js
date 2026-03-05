const express = require('express');
const path = require('path');

const app = express();

const PORT = 8080;

const pathToFrontend = path.join(__dirname, '../frontend/dist');
const serveStatic = express.static(pathToFrontend);

const logRoutes = (req, res, next) => {
    const time = new Date().toLocaleString();
    console.log(`${req.method}: ${req.originalUrl} - ${time}`);
    next();
};

app.use(logRoutes);
app.use(serveStatic);

const quotes = [
    { id: 1, author: 'Marie Curie', topic: 'science', text: 'Nothing in life is to be feared, it is only to be understood.' },
    { id: 2, author: 'Albert Einstein', topic: 'science', text: 'Imagination is more important than knowledge.' },
    { id: 3, author: 'Carl Sagan', topic: 'science', text: 'Somewhere, something incredible is waiting to be known.' },
    { id: 4, author: 'Maya Angelou', topic: 'leadership', text: "I've learned that people will forget what you said, people will forget what you did, but people will never forget how you made them feel." },
    { id: 5, author: 'Nelson Mandela', topic: 'leadership', text: "It always seems impossible until it's done." },
    { id: 6, author: 'Toni Morrison', topic: 'leadership', text: 'If you have some power, then your job is to empower somebody else.' },
    { id: 7, author: 'Plato', topic: 'philosophy', text: 'Wise men speak because they have something to say; fools because they have to say something.' },
    { id: 8, author: 'Aristotle', topic: 'philosophy', text: "The more you know, the more you realize you don't know." },
    { id: 9, author: 'Frida Kahlo', topic: 'art', text: 'I never painted dreams. I painted my own reality.' },
    { id: 10, author: 'Leonardo da Vinci', topic: 'art', text: 'Simplicity is the ultimate sophistication.' },
];

const listQuotes = (req, res, next) => {
    const query = req.query.topic;
    if (query) {
        res.send(quotes.filter(quote => quote.topic === query.toLowerCase()));
    } else {
        res.send(quotes);
    }
};

const getQuote = (req, res, next) => {
    const { id } = req.params;
    const quote = quotes.find(quote => quote.id === Number(id));
    if (!quote) {
        res.status(404).send({ error: `No quote found with id ${id}` });
    } else {
        res.send(quote);
    }
};

const serve404 = (req, res, next) => {
    res.status(404).send({ error: `Not found: ${req.originalUrl}` });
};

app.get('/api/quotes', listQuotes);
app.get('/api/quotes/:id', getQuote);

app.use(serve404);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});