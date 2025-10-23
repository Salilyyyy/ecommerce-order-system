const ProductFactory = require('../factories/ProductFactory');
const Order = require('../Order');
const CreditCardPayment = require('../strategies/CreditCardPayment');
const PayPalPayment = require('../strategies/PayPalPayment');
const BankTransferPayment = require('../strategies/BankTransferPayment');
const Logger = require('../utils/Logger');
const EmailNotification = require('../observers/EmailNotification');
const DiscountedProduct = require('../models/DiscountedProduct');

class OrderFacade {
  constructor() {
    this.logger = Logger.getInstance();
    this.currentOrder = new Order();
    this.currentOrder.addObserver(new EmailNotification());
    this.orderLog = [];
  }

  createProduct(type, name, price) {
    return ProductFactory.createProduct(type, name, price);
  }

  createDiscountedProduct(product, discountPercent) {
    return new DiscountedProduct(product, discountPercent);
  }

  addProductToOrder(product) {
    this.currentOrder.addProduct(product);
    this.logger.log(`Added ${product.name} to order`);
  }

  setPaymentMethod(method) {
    let strategy;
    switch (method) {
      case 'creditcard':
        strategy = new CreditCardPayment();
        break;
      case 'paypal':
        strategy = new PayPalPayment();
        break;
      case 'banktransfer':
        strategy = new BankTransferPayment();
        break;
      default:
        throw new Error('Unknown payment method');
    }
    this.currentOrder.setPaymentStrategy(strategy);
    this.logger.log(`Payment method set to ${method}`);
  }

  placeOrder() {
    if (!this.currentOrder.paymentStrategy) {
      console.log('Please set a payment method before placing the order.');
      return;
    }
    this.logger.log('Placing order...');
    const details = this.currentOrder.getOrderDetails();
    console.log(details);
    const success = this.currentOrder.processPayment();
    if (success) {
      this.logger.log('Order placed successfully!');
      this.logOrder(details);
      this.currentOrder = new Order();
      this.currentOrder.addObserver(new EmailNotification());
    } else {
      this.logger.log('Payment failed!');
    }
  }

  logOrder(details) {
    console.log('Logging order to system...');
    this.orderLog.push({ timestamp: new Date().toISOString(), details });
    console.log(details);
  }

  getSystemLog() {
    console.log('=== System Order Log ===');
    if (this.orderLog.length === 0) {
      console.log('No orders logged yet.');
    } else {
      this.orderLog.forEach((entry, index) => {
        console.log(`${index + 1}. ${entry.timestamp}\n${entry.details}\n---`);
      });
    }
  }

  getCurrentOrderDetails() {
    return this.currentOrder.getOrderDetails();
  }
}

module.exports = OrderFacade;
