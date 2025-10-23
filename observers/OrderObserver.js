class OrderObserver {
  update(order) {
    throw new Error('Update method must be implemented');
  }
}

module.exports = OrderObserver;
