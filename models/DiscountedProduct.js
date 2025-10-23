const Product = require('./Product');

class DiscountedProduct {
  constructor(product, discountPercent) {
    this.product = product;
    this.discountPercent = discountPercent;
  }

  get name() {
    return this.product.name;
  }

  get price() {
    return this.product.price * (1 - this.discountPercent / 100);
  }

  get category() {
    return this.product.category;
  }

  getDescription() {
    return `${this.product.getDescription()} (Discounted by ${this.discountPercent}%)`;
  }
}

module.exports = DiscountedProduct;
