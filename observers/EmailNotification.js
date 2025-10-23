const OrderObserver = require('./OrderObserver');

class EmailNotification extends OrderObserver {
  update(order) {
    console.log(`Email sent: Order placed with total $${order.calculateTotal()}`);
  }
}

module.exports = EmailNotification;
