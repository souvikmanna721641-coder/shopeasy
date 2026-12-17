require('dotenv').config();
const bcrypt = require('bcryptjs');
const db = require('./db');
const categories = ['Electronics','Fashion','Home & Kitchen'];
const insertCategory = db.prepare('INSERT OR IGNORE INTO categories(name) VALUES(?)');
categories.forEach(c => insertCategory.run(c));
const count = db.prepare('SELECT COUNT(*) AS n FROM products').get().n;
if (!count) {
 const ids = Object.fromEntries(db.prepare('SELECT id,name FROM categories').all().map(x => [x.name,x.id]));
 const products = [
  ['Wireless Headphones','Bluetooth headphones with clear sound.',249900,20,'https://images.unsplash.com/photo-1505740420928-5e560c06d30e'],
  ['Smart Watch','Smart watch with fitness tracking.',399900,15,'https://images.unsplash.com/photo-1523275335684-37898b6baf30'],
  ['Bluetooth Speaker','Portable wireless speaker.',159900,18,'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1'],
  ['USB-C Charger','Fast charging wall adapter.',79900,30,'https://images.unsplash.com/photo-1583863788434-e58a36330cf0'],
  ['Cotton T-Shirt','Comfortable everyday cotton t-shirt.',49900,40,'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab'],
  ['Denim Jeans','Classic blue denim jeans.',129900,22,'https://images.unsplash.com/photo-1542272604-787c3835535d'],
  ['Casual Sneakers','Lightweight casual sneakers.',189900,16,'https://images.unsplash.com/photo-1542291026-7eec264c27ff'],
  ['Backpack','Everyday backpack with laptop section.',99900,25,'https://images.unsplash.com/photo-1553062407-98eeb64c6a62'],
  ['Coffee Maker','Compact drip coffee maker.',219900,10,'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085'],
  ['Table Lamp','Minimal desk lamp.',89900,14,'https://images.unsplash.com/photo-1507473885765-e6ed057f782c'],
  ['Cookware Set','Non-stick cookware set.',279900,8,'https://images.unsplash.com/photo-1556911220-bff31c812dba'],
  ['Water Bottle','Reusable stainless steel bottle.',39900,35,'https://images.unsplash.com/photo-1602143407151-7111542de6e8'],
  ['Laptop Stand','Adjustable aluminium laptop stand.',119900,12,'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46'],
  ['Sunglasses','UV protection everyday sunglasses.',69900,19,'https://images.unsplash.com/photo-1511499767150-a48a237f0083'],
  ['Cushion Cover','Soft decorative cushion cover.',29900,28,'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2']
 ];
 const add = db.prepare('INSERT INTO products(category_id,name,description,price,stock,image_url) VALUES(?,?,?,?,?,?)');
 products.forEach((p,i) => add.run(ids[categories[Math.floor(i/5)]],p[0],p[1],p[2],p[3],p[4]));
}
const email = process.env.ADMIN_EMAIL || 'admin@shopeasy.com';
if (!db.prepare('SELECT id FROM users WHERE email=?').get(email)) {
 const hash = bcrypt.hashSync(process.env.ADMIN_PASSWORD || 'Admin@123', 10);
 db.prepare('INSERT INTO users(name,email,password_hash,role) VALUES(?,?,? ,\'admin\')').run(process.env.ADMIN_NAME || 'ShopEasy Admin', email, hash);
}
console.log('Database ready. Admin:', email);
