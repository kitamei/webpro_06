"use strict";

const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use("/public", express.static(__dirname + "/public"));

let gontya = [
  { id:1, name:"黒糖烏龍ミルクティー", price:590, kcal_hot:196, kcal_iced:257, caffeine:68, image:"koku.jpeg"},
  { id:2, name:"阿里山ウーロンミルクティー", price:550, kcal_hot:102, kcal_iced:211, caffeine:63, image:"milk.jpeg"},
  { id:3, name:"アールグレイティー", price:390, kcal_hot:27, kcal_iced:27, caffeine:120, image:"sto.jpeg"},
  { id:4, name:"ざくろ&ストロベリーアールグレイジェラッティー", price:620, kcal_hot:0, kcal_iced:132, caffeine:41, image:"zakuro.jpeg"},
  { id:5, name:"パッションフルーツ阿里山ティーエード", price:540, kcal_hot:0, kcal_iced:110, caffeine:61, image:"passio.jpeg"},
  { id:6, name:"タロミルク", price:550, kcal_hot:500, kcal_iced:276, caffeine:0, image:"taro.jpeg"},
];

app.get("/gontya", (req, res) => {
  res.render('gontya', {data: gontya} );
});

app.get("/gontya/create", (req, res) => {
  res.redirect('/public/gontya_new.html');
});

app.get("/gontya/:number", (req, res) => {
  const number = req.params.number;
  const detail = gontya[number - 1];

  res.render("gontya_detail", {data: detail});
});

app.get("/gontya/delete/:number", (req, res) => {
  const number = req.params.number;
  gontya.splice(number - 1, 1);

  for (let i = 0; i < gontya.length; i++) {
    gontya[i].id = i + 1;
  }

  res.redirect('/gontya');
});

app.post("/gontya", (req, res) => {
  const id = gontya.length + 1;
  const name = req.body.name;
  const price = Number(req.body.price);
  const kcal_hot = Number(req.body.kcal_hot);
  const kcal_iced = Number(req.body.kcal_iced);
  const caffeine = Number(req.body.caffeine);
  gontya.push( { id: id, name: name, price: price, kcal_hot: kcal_hot, kcal_iced: kcal_iced, caffeine: caffeine} );
  console.log( gontya );
  res.render('gontya', {data: gontya} );
});

app.get("/gontya/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = gontya[ number -1 ];
  res.render('gontya_edit', {id: number, data: detail} );
});

app.post("/gontya/update/:number", (req, res) => {
  const number = req.params.number;
  const detail = gontya[number - 1];

  detail.name = req.body.name;
  detail.price = Number(req.body.price);
  detail.kcal_hot = Number(req.body.kcal_hot);
  detail.kcal_iced = Number(req.body.kcal_iced);
  detail.caffeine = Number(req.body.caffeine);

  console.log(gontya);
  res.redirect(`/gontya/${number}`);
});

let apple = [
  { id:1, name:"つがる", season:"９月上旬～９月下旬", taste:"甘味で糖度は12～13.5%に達する", color:"紅色で縞状", year:1975, image:"red.001.jpeg"},
  { id:2, name:"トキ", season:"9月下旬～11月下旬", taste:"甘酸適和", color:"黄色", year:2004, image:"yero.001.jpeg"},
  { id:3, name:"ふじ", season:"11月上旬～3月頃", taste:"蜜が入りやすく甘みが強い", color:"紅色で縞状", year:1962, image:"red.001.jpeg"},
  { id:4, name:"王林", season:"10月下旬～翌年6月頃", taste:"酸が少なく甘さが強い", color:"緑黄色", year:1952, image:"green.001.jpeg"},
  { id:5, name:"ジョナゴールド", season:"10月中旬～12月下旬", taste:"やや酸味が強い", color:"橙紅色で縞状", year:1943, image:"red.001.jpeg"},
  { id:6, name:"シナノゴールド", season:"10月下旬～5月下旬", taste:"酸味がやや強い", color:"黄色", year:1999, image:"yero.001.jpeg"},
];

app.get("/apple", (req, res) => {
  res.render('apple', {data: apple} );
});

app.get("/apple/create", (req, res) => {
  res.redirect('/public/apple_new.html');
});

app.get("/apple/:number", (req, res) => {
  const number = req.params.number;
  const detail = apple[number - 1];

  res.render("apple_detail", {data: detail});
});

app.get("/apple/delete/:number", (req, res) => {
  const number = req.params.number;
  apple.splice(number - 1, 1);

  for (let i = 0; i < apple.length; i++) {
  apple[i].id = i + 1;
  }

  res.redirect('/apple');
});

app.post("/apple", (req, res) => {
  const id = apple.length + 1;
  const name = req.body.name;
  const season = req.body.season;
  const taste = req.body.taste;
  const color = req.body.color;
  const year = Number(req.body.year);
  apple.push( {  id: id, name: name, season: season, taste: taste, color: color, year: year} );
  console.log( apple );
  res.render('apple', {data: apple} );
});

app.get("/apple/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = apple[ number -1 ];
  res.render('apple_edit', {id: number, data: detail} );
});

app.post("/apple/update/:number", (req, res) => {
  const number = req.params.number;
  const detail = apple[number - 1];

  detail.name = req.body.name;
  detail.season = req.body.season;
  detail.taste = req.body.taste;
  detail.color = req.body.color;
  detail.year = Number(req.body.year);

  console.log(apple);
  res.redirect(`/apple/${number}`);
});

let ive = [
  { id:1, name:"ユジン", birthday:"2003年9月1日", position:"リーダー・ボーカル", instagram:"_yujin_an", height:173, time:1.5, image:"yuj.001.jpeg"},
  { id:2, name:"ガウル", birthday:"2002年9月24日", position:"ラッパー", instagram:"fallingin__fall", height:164, time:4, image:"gau.001.jpeg"},
  { id:3, name:"レイ", birthday:"2004年2月3日", position:"ラッパー・ボーカル", instagram:"reinyourheart", height:169, time:3.5, image:"rei.001.jpeg"},
  { id:4, name:"ウォニョン", birthday:"2004年8月31日", position:"ボーカル", instagram:"for_everyoung10", height:173, time:1.2, image:"wo.001.jpeg"},
  { id:5, name:"リズ", birthday:"2004年11月21日", position:"ボーカル", instagram:"liz.yeyo", height:170, time:2, image:"liz.001.jpeg"},
  { id:6, name:"イソ", birthday:"2007年2月21日", position:"ボーカル", instagram:"eeseooes", height:166, time:2.5, image:"iso.001.jpeg"},
];

app.get("/ive", (req, res) => {
  res.render('ive', {data: ive} );
});

app.get("/ive/create", (req, res) => {
  res.redirect('/public/ive_new.html');
});

app.get("/ive/:number", (req, res) => {
  const number = req.params.number;
  const detail = ive[number - 1];

  res.render("ive_detail", {data: detail});
});

app.get("/ive/delete/:number", (req, res) => {
  const number = req.params.number;
  ive.splice(number - 1, 1);

  for (let i = 0; i < ive.length; i++) {
  ive[i].id = i + 1;
  }

  res.redirect('/ive');
});

app.post("/ive", (req, res) => {
  const id = ive.length + 1;
  const name = req.body.name;
  const birthday = req.body.birthday;
  const position = req.body.position;
  const instagram = req.body.instagram;
  const height = Number(req.body.height);
  const time = Number(req.body.time);
  ive.push( { id: id, name: name, birthday: birthday, position: position, instagram: instagram, height: height, time: time} );
  console.log( ive );
  res.render('ive', {data: ive} );
});

app.get("/ive/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = ive[ number -1 ];
  res.render('ive_edit', {id: number, data: detail} );
});

app.post("/ive/update/:number", (req, res) => {
  const number = req.params.number;
  const detail = ive[number - 1];

  detail.name = req.body.name;
  detail.birthday = req.body.birthday;
  detail.position = req.body.position;
  detail.instagram = req.body.instagram;
  detail.height = Number(req.body.height);
  detail.time = Number(req.body.time);

  console.log(ive);
  res.redirect(`/ive/${number}`);
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
