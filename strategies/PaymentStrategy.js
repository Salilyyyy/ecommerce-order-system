class PaymentStrategy {
  pay(amount, details) {
    throw new Error('Pay method must be implemented');
  }
}

module.exports = PaymentStrategy;
