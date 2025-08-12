const express = require('express');
const ExpressError = require('./expressError');
const app = express();
const port = 3000;
const itemsRouter = require('./routes/items.js');

app.use(express.json());
app.use('/items', itemsRouter);

app.get('/', (req, res) => {
    //handle root
});

/** general error handler */

app.use((req, res, next) => {
    const err = new ExpressError("Not Found", 404);

    // pass the error to the next piece of middleware
    return next(err);
});

/** general error handler */

app.use((err, req, res, next) => {
    res.status(err.status || 500);

    return res.json({
        error: err,
        message: err.message
    });
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});