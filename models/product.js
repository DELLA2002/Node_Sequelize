const Sequelize = require('sequelize');

const sequelize = require('../util/database');

const Product = sequelize.define('product' , {
    id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey : true
    },
    title: {
        type: Sequelize.STRING,
        allowNull: false
    }
});

module.exports = Product;


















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