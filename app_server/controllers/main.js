const mongoose = require('mongoose');
const Trip = mongoose.model('Trip');

const index = (req, res) => {
    res.render('index', {
        title: 'Travlr Getaways',
        heading: 'Welcome to Travlr Getaways'
    });
};

const travel = (req, res) => {
    Trip.find({}, (err, trips) => {
        if (err) {
            console.log(err);
            return res.render('travel', { trips: [] });
        }

        res.render('travel', {
            title: 'Travel',
            heading: 'Available Trips',
            trips: trips
        });
    });
};

const about = (req, res) => {
    res.render('about', {
        title: 'About',
        heading: 'About Travlr Getaways'
    });
};

module.exports = {
    index,
    travel,
    about
};