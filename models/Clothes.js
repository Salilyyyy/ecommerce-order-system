const Product = require('./Product');

class Clothes extends Product {
  constructor(name, price) {
    super(name, price, 'Clothes');
  }
}

module.exports = Clothes;
