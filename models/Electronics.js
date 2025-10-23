const Product = require('./Product');

class Electronics extends Product {
  constructor(name, price) {
    super(name, price, 'Electronics');
  }
}

module.exports = Electronics;
