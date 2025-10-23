const Electronics = require('../models/Electronics');
const Clothes = require('../models/Clothes');
const Book = require('../models/Book');

class ProductFactory {
  static createProduct(type, name, price) {
    switch (type) {
      case 'electronics':
        return new Electronics(name, price);
      case 'clothes':
        return new Clothes(name, price);
      case 'book':
        return new Book(name, price);
      default:
        throw new Error('Unknown product type');
    }
  }
}

module.exports = ProductFactory;
