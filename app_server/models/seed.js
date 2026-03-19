require('./db');
require('./trips');

const mongoose = require('mongoose');
const Trip = mongoose.model('Trip');

const trips = [
    {
        name: "Hawaii Adventure",
        length: "7 days",
        resort: "Maui Beach Resort",
        perPerson: "$2200",
        image: "images/hawaii.jpg",
        description: "Enjoy beaches and island tours."
    },
    {
        name: "European Escape",
        length: "10 days",
        resort: "Paris Central Hotel",
        perPerson: "$3100",
        image: "images/europe.jpg",
        description: "Visit famous landmarks across Europe."
    },
    {
        name: "Mountain Retreat",
        length: "5 days",
        resort: "Aspen Lodge",
        perPerson: "$1800",
        image: "images/mountains.jpg",
        description: "Relax in scenic mountain views."
    }
];

Trip.deleteMany({})
    .then(() => Trip.insertMany(trips))
    .then(() => {
        console.log("Database seeded!");
        mongoose.connection.close();
    })
    .catch(err => {
        console.log(err);
        mongoose.connection.close();
    });