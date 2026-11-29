var express = require('express');
var router = express.Router();

/* GET home page. */
//When its "/" go to index.ejs
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' }); 
});

/* GET home page. */
//When its "/home" go to index.ejs
router.get('/home', function(req, res, next) {
  res.render('index', { title: 'Home' }); 
});

/* GET list page. */
//When its "/" go to contactus.ejs
router.get('/Cars', function(req, res, next) {
  res.render('list', { title: 'Cars' }); 
});
module.exports = router;


