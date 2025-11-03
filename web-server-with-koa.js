/*
Koa.js ile web sunucumuzu yazalım.
Öncelikle şunu belirteyim. Koa.js hakkında konuşmadığımızı biliyorum ve bu ödev ilk aşamada bizi zorlayacak. Buradaki amacım yeni bir teknolojiye başlama cesareti oluşturmak ve hata yapma özgürlüğümüz olduğunu göstermek.

koa paketini indirelim.
index, hakkimda ve iletisim sayfaları oluşturalım.
Sayfalara içerik olarak xxx sayfasına hoşgeldiniz şeklinde h1 başlıkları yazdıralım.
port numarası olarak 3000'i kullanalım.
*/

const Koa = require('koa');
const Router = require("koa-router");

const app = new Koa();
const router = new Router();

router.get('/', (ctx, next) => {
  ctx.status = 200;
  ctx.set("Content-Type", "text/html; charset=utf-8");
  ctx.body = '<h1>Ana Sayfaya Hoşgeldiniz</h1>';
});

router.get('/about', (ctx, next) => {
  ctx.status = 200;
  ctx.set("Content-Type", "text/html; charset=utf-8");
  ctx.body = '<h1>Hakkımda Hoşgeldiniz</h1>';
});

router.get('/contact', (ctx, next) => {
  ctx.status = 200;
  ctx.set("Content-Type", "text/html; charset=utf-8");
  ctx.body = '<h1>İletişim Hoşgeldiniz</h1>';
});

app.use(async (ctx, next) => {
  await next();
  if (ctx.status === 404) {
    ctx.status = 404;
    ctx.body = "<h1>404 SAYFA BULUNAMADI</h1>";
  }
});


app
  .use(router.routes())
  .use(router.allowedMethods());

const port = 3000

app.listen(port, () => {
  console.log(`Koa ile oluşturulan sunucu, ${port} portunda başlatıldı.`)
});