var fs = require('fs');
var trips = JSON.parse(fs.readFileSync('./data/trips.json', 'utf8'));

/* GET travel view */
const travel = (req, res) => {
    res.render('travel', { 
      title: 'Travlr - Travel',
      pageHeader: {
        title: 'Travlr',
        strapline: 'Adventure starts here'
      },
      trips: [
        { name: 'Iceland Expedition', length: '7 days', price: '$2,100' },
        { name: 'Paris Getaway', length: '5 days', price: '$1,650' },
        { name: 'Tokyo Highlights', length: '6 days', price: '$2,300' }
      ]
    });
  };


module.exports = {
  travel
};