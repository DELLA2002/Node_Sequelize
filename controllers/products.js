const Product = require("../models/product");

exports.getAddProduct =  (req , res , next) => {
    // console.log("in another middleware");
    res.render('admin/edit-product', 
        {
            docTitle : "add product",
            editing: false
        });
};

exports.postAddProducts = (req , res , next) => {
    // products.push({title : req.body.title});
    const title = req.body.title;
    req.user.createProduct({
        title: title
    })
    .then(result => {
        console.log(result); 
        res.redirect('/');
    }).catch(err => {
        console.log(err);
    })
};
exports.getEditProduct = (req , res , next) => {
    const editMode = req.query.edit;
    if (!editMode){
        return res.redirect('/');
    }
    const prodId = req.params.productId;
    Product.findByPk(prodId).then(product => {
        if(!product){
            return res.redirect('/');
        }
        res.render('admin/edit-product' , {
            docTitle : "edit product",
            editing : editMode,
            product: product
        });
    }).catch(err => console.log(err));
}
exports.postEditProduct = (req , res , next) => {
    const prodId = req.body.productId;
    const prodTitle = req.body.title;
    Product.findByPk(prodId).then(product => {
        product.title = prodTitle;
        return product.save();
    }).then(result => {
        console.log("updated Successfully");
        res.redirect('/');
    }
    ).catch(err => console.log(err));
}
exports.deleteProduct = (req , res , next) => {
    const prodId = req.body.productId;
    Product.findByPk(prodId).then(product => {
        return product.destroy();
    }).then(result => {
        res.redirect('/');
    }).catch(err => console.log(err));
}
exports.getHome = (req , res , next) => {
    Product.findAll().then(products => {
        res.render('shop/index' ,
            {prods: products ,
            docTitle : "Home" ,
            hasProduct : products.length > 0
        });
    }).catch(err => {
        console.log(err);
    });
};
exports.getCart = (req , res , next) => {
    req.user.getCart()
    .then(cart => {
        return cart.getProducts().then(products => {
                res.render('shop/cart' , {docTitle : "Cart" , products: products});
        }).catch(err => console.log(err));
    })
    .catch(err => console.log(err));
    // Cart.getProducts(cart => {
    //     Product.fetchAll(products => {
    //         const cartProducts = [];
    //         for (product of products) {
    //             const cartProductData = cart.products.find(prod => prod.id === product.id);
    //             if(cartProductData) {
    //                 cartProducts.push({productData : product, qty: cartProductData.qty});
    //             }
    //         }
    //         res.render('shop/cart' , {docTitle : "Cart" , products: cartProducts});
    //     });
    // });
}
exports.postCard = (req , res , next) => {
    const prodId = req.body.productId;
    let fetchedCart;
    let newQuantity = 1;
    req.user.getCart()
    .then(cart => {
        fetchedCart = cart;
        return cart.getProducts({where : {id : prodId}});
    })
    .then(products => {
        let product;
        if (products.length > 0){
            product = products[0];
        }
        if (product){
            const oldQuantity = product.cartItem.quantity;
            newQuantity = oldQuantity + 1;
            return product;
        }
        return Product.findByPk(prodId);
    })
    .then(product => {
        return fetchedCart.addProduct(product , { through : {quantity : newQuantity} })
    })
    .then(() => {
        res.redirect('/cart');
    })
    .catch(err => console.log(err));
}
exports.postDeleteCartItem = (req , res , next) => {
    const prodId = req.body.productId;
    req.user.getCart()
    .then(cart => {
        return cart.getProducts({where: {id : prodId}});
    })
    .then(products => {
        const product = products[0];
        return product.cartItem.destroy();
    })
    .then(() => {
        res.redirect("/cart");
    })
    .catch(err => console.log(err));
}
exports.postOrder = (req , res , next) => {
    let fetchedCart;
    req.user.getCart()
    .then(cart => {
        fetchedCart = cart;
        return cart.getProducts();
    })
    .then(products => {
        return req.user.createOrder()
        .then(order => {
            return order.addProducts(
                products.map(product => {
                    product.orderItem = {quantity : product.cartItem.quantity};
                    return product;
                })
            );
        })
        .catch(err => console.log(err));
    })
    .then(result => {
        return fetchedCart.setProducts(null);
    })
    .then(result => {
        res.redirect('/orders');
    })
    .catch(err => console.log(err));
}
exports.getOrder = (req , res , next) => {
    res.render('shop/orders' , {docTitle : "Orders"});
}
exports.getCheckout = (req , res , next) => {
    res.render('shop/checkout' , {docTitle : "Checkout"});
}
exports.getProduct = (req , res , next) => {
    const prodId = req.params.productId;
    Product.findByPk(prodId)
    .then(product => {
        res.render('shop/product-details' , {product: product , docTitle: "products"});
    })
    .catch(err => {
        console.log(err);
    });
}
exports.getProducts =  (req , res , next) => {
    // console.log("in another middleware");
    // console.log(adminData.products)
    req.user.getProducts().then(products => {
        res.render('shop/product-list' ,
            {prods: products ,
            docTitle : "My shop" ,
            hasProduct : products.length > 0
        });
    }).catch(err => {
        console.log(err);
    });
};

