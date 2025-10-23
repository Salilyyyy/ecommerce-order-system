const Product = require('./Product');

class Book extends Product {
  constructor(name, price) {
    super(name, price, 'Book');
  }
}

module.exports = Book;
