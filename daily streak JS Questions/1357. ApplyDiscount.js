/**
 * @param {number} n
 * @param {number} discount
 * @param {number[]} products
 * @param {number[]} prices
 */
var Cashier = function(n, discount, products, prices) {
    
};

/** 
 * @param {number[]} product 
 * @param {number[]} amount
 * @return {number}
 */
Cashier.prototype.getBill = function(product, amount) {
    
};

var Cashier = function(n, discount, products, prices) {
    this.n = n;
    this.discount = discount;
    this.customerCount = 0;

    this.priceMap = new Map();

    for (let i = 0; i < products.length; i++) {
        this.priceMap.set(products[i], prices[i]);
    }
};

Cashier.prototype.getBill = function(product, amount) {
    let bill = 0;

    for (let i = 0; i < product.length; i++) {
        bill += this.priceMap.get(product[i]) * amount[i];
    }

    this.customerCount++;

    if (this.customerCount % this.n === 0) {
        bill *= (100 - this.discount) / 100;
    }

    return bill;
};