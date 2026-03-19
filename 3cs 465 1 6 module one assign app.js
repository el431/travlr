var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use("/travel", travlrRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
const express = require('express');
const path = require('path');
const hbs = require("hbs");

app.set("views", path.join(__dirname, "app_server", "views"));
app.set("view engine", "hbs");

hbs.registerPartials(path.join(__dirname, "app_server/views/partials"));

const indexRouter = require("./app_server/routes/index");
const travlrRouter = require("./app_server/routes/travlr");

app.use("/", indexRouter);
app.use("/travel", travlrRouter);

const app = express();

// view engine setup (HBS)
app.set("views", path.join(__dirname, "app_server", "views"));
app.set("view engine", "hbs");

// register partials folder
hbs.registerPartials(path.join(__dirname, "app_server", "views", "partials"));

// Set port
const PORT = process.env.PORT || 3000;

// Serve static files from public folder
app.use(express.static(path.join(__dirname, 'public')));

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = app;