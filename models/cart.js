const Sequelize = require('sequelize');

const sequelize = require('../util/database');

const Cart = sequelize.define('cart' , {
    id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey : true
    }
});

module.exports = Cart;


















// // const fs = require("fs");
// // const path = require("path");
// const Cart = require('./cart');
// const db  = require('../util/database');
// // const p = path.join(path.dirname(process.mainModule.filename) , 'data' , 'products.json');


// // const getProductsFromFile = (cb) => {
// //     fs.readFile(p , (err , fileContent) => {
// //         if (err){
// //             cb([]);
// //         } else {
// //             cb(JSON.parse(fileContent));
// //         }
// //     })
// // }

// module.exports = class Product {
//     constructor(id, title) {
//         this.id = id;
//         this.title = title;
//     }

//     save() {
//         // getProductsFromFile(products => {
//         //     // editing if there is existing item with id
//         //     if(this.id){
//         //         const existingProductIndex = products.findIndex(prod => prod.id === this.id);
//         //         const updatedProducts = [...products];
//         //         updatedProducts[existingProductIndex] = this;
//         //         fs.writeFile(p , JSON.stringify(updatedProducts) , (err) => {
//         //             console.log(err);
//         //         });
//         //     }else{
//         //         // adding if there is no existing item with id
//         //         this.id = Math.random().toString();
//         //         products.push(this);
//         //         fs.writeFile(p , JSON.stringify(products) , (err) => {
//         //             console.log(err);
//         //         });
//         //     }
//         // });
//         return db.execute('INSERT INTO products (title) VALUES (?)' , [this.title]);
//     }
//     static Delete(id) {
//         // getProductsFromFile( products => {
//         //     const updatedProducts = products.filter(prod => prod.id !== id);
//         //     fs.writeFile(p , JSON.stringify(updatedProducts) , (err) => {
//         //             if(!err){
//         //                 Cart.deleteById(id);
//         //             }
//         //     });
//         // })
//     }
//     static fetchAll(){
//         // getProductsFromFile(cb);
//         return db.execute('SELECT * FROM products');
//     }

//     static findById(id){
//         // getProductsFromFile(products => {
//         //     const prodId = products.find(p => p.id === id);
//         //     cb(prodId);
//         // })
//         return db.execute('SELECT * FROM products WHERE products.id = ?' , [id]);
//     }
// }










// const fs = require('fs');
// const path = require('path');

// const p = path.join(path.dirname(process.mainModule.filename) , 'data' , 'cart.json');


// module.exports = class Cart {
//     static addProduct(id) {
//         fs.readFile(p , (err , fileContnet) => {
//             let cart = {products: [] };
//             if (!err){
//                 cart = JSON.parse(fileContnet);
//             }
//             const existingProductIndex = cart.products.findIndex( prod => prod.id === id);
//             const existingProduct = cart.products[existingProductIndex];
//             let updatedProduct;
//             if(existingProduct) {
//                 updatedProduct = {...existingProduct};
//                 updatedProduct.qty = updatedProduct.qty + 1 ;
//                 cart.products = [...cart.products];
//                 cart.products[existingProductIndex] = updatedProduct;
//             } else {
//                 updatedProduct = {id: id , qty: 1};
//                 cart.products = [...cart.products , updatedProduct];
//             }
//             fs.writeFile(p , JSON.stringify(cart) , err => {
//                 console.log(err);
//             });
//         });
//     }
//     static deleteById(id) {
//         fs.readFile(p , (err , fileContnet) => {
//             if(err) {
//                 return;
//             }
//             const updatedCart = {...JSON.parse(fileContnet)};
//             updatedCart.products = updatedCart.products.filter(prod => prod.id !== id);
//             fs.writeFile(p , JSON.stringify(updatedCart) , err => {
//                 console.log(err);
//             });
//         })
//     }
//     static getProducts(cb) {
//         fs.readFile(p , (err , fileContent) => {
//                 if (err){
//                     cb(null);
//                 } else {
//                     cb(JSON.parse(fileContent));
//                 }
//             })
//     }
// }