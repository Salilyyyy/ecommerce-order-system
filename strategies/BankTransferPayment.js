const PaymentStrategy = require('./PaymentStrategy');

class BankTransferPayment extends PaymentStrategy {
  pay(amount, details = {}) {
    console.log(`Processing bank transfer payment of $${amount}`);
    return true;
  }
}

module.exports = BankTransferPayment;
