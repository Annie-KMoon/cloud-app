// 웹 어플리케이션을 위한 기본 설정을 가짐.
// 모듈을 로딩하고 템플릿 엔진 설정하며, 라우트 설정함
// 상단부에는 사용할 모듈을 로딩하는 코드 작성
// 외부 모듈을 해당 파일에서 사용하고 싶다면 require()함수를 호출함. (cjs 모듈 / es-import 사용(파이어베이스, 카카오 사용시 설명))

var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
//아래는 라우팅을 지원하는 모듈이 있는 물리적 위치 값이다.
//var는 호이스팅 이슈로 쓰지 않는 것을 권장, const나 let 사용
var usersRouter = require('./routes/users');

//calendar, youtube추가
var calendarRouter = require('./routes/calendar')
var youtubeRouter = require('./routes/youtube')

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter); //url 라우터

app.use('/calendar', calendarRouter);
app.use('/youtube', youtubeRouter);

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
