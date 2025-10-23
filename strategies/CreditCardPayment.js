const PaymentStrategy = require('./PaymentStrategy');

class CreditCardPayment extends PaymentStrategy {
  pay(amount, details = {}) {
    console.log(`Processing credit card payment of $${amount}`);
    return true;
  }
}

module.exports = CreditCardPayment;
