//의존성 주입으로 설치한 express 프레임워크 객체를 참조한다.
//npm i express
//npm i -D express (개발자 버젼, 배포시 빠짐)-package.js dependencies확인
const express = require('express'); //모듈(CJS, ESM)
const router = express.Router(); //함수의 괄호가 아니라 객체괄호-생성자함수

// Get users listen
// get메서드는 파라미터가 두 개 이다.
// 첫번째 파라미터 자리에는 endpoint가 온다.
// 두번째 자리에는 콜백 함수가 온다.(req:요청, res:응답, next:미들웨어 호출함수)
// -> http://localhost:3000/calendar ->  app.js
router.get("/", function(req, res, next){
  res.send('카렌더 페이지') //mime type이 text/plain이다.
  //next()
})

// 일정관리1
// -> http://localhost:3000/calendar/calendar1 ->  app.js
router.get("/calendar1", function(req, res, next){
  res.render('index', { title: '일정관리1', pageName: 'pages/calendar/calendar1.ejs' })
  //mime type이 text/html ->XXX>ejs 사용(태그와 데이터 섞어쓰기 가능)
  //next()
})

// 일정관리2
// -> http://localhost:3000/calendar/calendar2 ->  app.js
router.get("/calendar2", function(req, res, next){
  res.render('index', { title: '일정관리2', pageName: 'pages/calendar/calendar2.ejs' })
})

// 일정관리3
// -> http://localhost:3000/calendar/calendar3->  app.js
router.get("/calendar3", function(req, res, next){
  res.render('index', { title: '일정관리3', pageName: 'pages/calendar/calendar3.ejs' })
})

module.exports = router;