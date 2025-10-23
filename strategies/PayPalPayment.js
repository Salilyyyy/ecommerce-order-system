const PaymentStrategy = require('./PaymentStrategy');

class PayPalPayment extends PaymentStrategy {
  pay(amount, details = {}) {
    console.log(`Processing PayPal payment of $${amount}`);
    return true;
  }
}

module.exports = PayPalPayment;
