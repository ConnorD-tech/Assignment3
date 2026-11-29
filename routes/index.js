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

/* GET aboutus page. */
//When its "/" go to aboutus.ejs
router.get('/aboutus', function(req, res, next) {
  res.render('aboutus', { title: 'About Us' }); 
});

/* GET projects page. */
//When its "/" go to projects.ejs
router.get('/projects', function(req, res, next) {
  res.render('projects', { title: 'Projects' }); 
});


/* GET contactus page. */
//When its "/" go to contactus.ejs
router.get('/Cars', function(req, res, next) {
  res.render('list', { title: 'Cars' }); 
});
module.exports = router;


