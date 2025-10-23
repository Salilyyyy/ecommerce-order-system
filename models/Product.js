class Product {
  constructor(name, price, category) {
    this.name = name;
    this.price = price;
    this.category = category;
  }

  getDescription() {
    return `${this.category}: ${this.name} - $${this.price}`;
  }
}

module.exports = Product;
