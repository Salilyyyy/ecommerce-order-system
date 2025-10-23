class Order {
  constructor() {
    this.products = [];
    this.paymentStrategy = null;
    this.observers = [];
  }

  addProduct(product) {
    this.products.push(product);
  }

  setPaymentStrategy(strategy) {
    this.paymentStrategy = strategy;
  }

  addObserver(observer) {
    this.observers.push(observer);
  }

  removeObserver(observer) {
    this.observers = this.observers.filter(obs => obs !== observer);
  }

  notifyObservers() {
    this.observers.forEach(observer => observer.update(this));
  }

  calculateTotal() {
    return this.products.reduce((total, product) => total + product.price, 0);
  }

  processPayment() {
    const total = this.calculateTotal();
    if (!this.paymentStrategy) {
      throw new Error('Payment strategy not set');
    }
    const success = this.paymentStrategy.pay(total);
    if (success) {
      this.notifyObservers();
    }
    return success;
  }

  getOrderDetails() {
    const products = this.products.map(p => p.getDescription()).join('\n');
    return `Order Details:\n${products}\nTotal: $${this.calculateTotal()}`;
  }
}

module.exports = Order;
