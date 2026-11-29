let express = require('express');
let router = express.Router();
let mongoose = require('mongoose');

//connect to our Car Model
let Car = require('../models/car');


//GET Route for the Car List page - READ Operation
router.get('/', async (req, res, next) => {
    try {
        const carList = await Car.find();
        res.render('Cars/list', {
            title: 'Cars',
            carList: carList
        })
    }
    catch (err) {
        console.log(err);
        res.render('Cars/list', {
            error: 'Error on Server'
        })
    }

})
// Create Operation
//get operation
router.get('/add', async (req, res, next) => {
    try {
        res.render('Cars/add', {
            title: 'Add Car'
        })
    }
    catch (err) {
        console.error(err)
        res.render('Cars/list', {
            error: 'Error on Server'
        })
    }
});
router.post('/add', async (req, res, next) => {
    try {
        let newCar = Car({
            "name": req.body.name,
            "author": req.body.author,
            "published": req.body.published,
            "description": req.body.description,
            "price": req.body.price
        })
        Car.create(newCar).then(() => {
            res.redirect('/car')
        })
    }
    catch (err) {
        res.render('Cars/list', {
            error: 'Error on Server'
        })
    }
});







/* Update Operation */
router.get('/edit/:id', async (req, res, next) => {
    try {
        const id = req.params.id;
        const carToEdit = await Car.findById(id);
        res.render('Cars/edit', {
            title: 'Edit Cark',
            Car: carToEdit
        })
    }
    catch (err) {
        console.error(err);
        next(err);
    }
});
router.post('/edit/:id', async (req, res, next) => { 
    try {
    let id = req.params.id;
    let updatedCar = Car({
        "_id": id,
        "name": req.body.name,
        "author": req.body.author,
        "published": req.body.published,
        "description": req.body.description,
        "price": req.body.price
    })
    Car.findByIdAndUpdate(id, updatedCar).then(() => {
        res.redirect('/car')
    })
}
catch (err) {
    console.error(err);
    res.render('Cars/list', {
        error: 'Error on Server'
    })
}
});

/* Delete Operation */
router.get('/delete/:id', async (req, res, next) => { 
    try{
        let id = req.params.id;
        Car.deleteOne({_id:id}).then(()=>{
            res.redirect('/car')
        })
    }
    catch (err) {
        res.render('Cars/list', {
            error: 'Error on Server'
        })
    }
});



module.exports = router;
