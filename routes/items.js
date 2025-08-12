const express = require('express');
let router = express.Router();
const items = require('../fakeDb.js');
const ExpressError = require('../expressError.js');

router
    .route('/')
    .get((req, res) => {
        res.json(items);
    })
    .post((req, res) => {
        items.push(req.body);
        res.json({ "added": items[items.length - 1] });
    });

router
    .route('/:name')
    .get((req, res, next) => {
        try {
            const item = items.find(item => item.name === req.params.name);
            if (!item) {
                throw new ExpressError("item doesn't exist", 404);
            }
            return res.json(items.find(item => item.name === req.params.name));
        } catch (e) {
            next(e);
        }
    })
    .patch((req, res, next) => {
        try {
            let index = items.findIndex(item => item.name === req.params.name);
            if (index == -1) {
                throw new ExpressError("item doesn't exist", 404);
            }
            items[index] = req.body;
            return res.json({ "updated": items[index] });
        } catch (e) {
            next(e);
        }
    })
    .delete((req, res, next) => {
        try {
            let index = items.findIndex(item => item.name === req.params.name);
            if (index == -1) {
                throw new ExpressError("item doesn't exist", 404);
            }
            items.splice(index, 1);
            return res.send({ message: "Deleted" });
        } catch (e) {
            next(e);
        }
    });


module.exports = router;