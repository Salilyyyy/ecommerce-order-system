const readline = require('readline');
const OrderFacade = require('./facades/OrderFacade');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const facade = new OrderFacade();

function showMenu() {
  console.log('\n=== E-commerce Order System ===');
  console.log('1. Add Product to Order');
  console.log('2. View Current Order');
  console.log('3. Set Payment Method');
  console.log('4. Place Order');
  console.log('5. View System Log');
  console.log('6. Exit');
}

function askChoice() {
  rl.question('Choose an option: ', (choice) => {
    switch (choice) {
      case '1':
        addProduct();
        break;
      case '2':
        viewOrder();
        break;
      case '3':
        setPayment();
        break;
      case '4':
        placeOrder();
        break;
      case '5':
        viewSystemLog();
        break;
      case '6':
        rl.close();
        break;
      default:
        console.log('Invalid choice');
        showMenu();
        askChoice();
    }
  });
}

function addProduct() {
  rl.question('Product type (electronics, clothes, book): ', (type) => {
    rl.question('Product name: ', (name) => {
      rl.question('Product price: ', (priceStr) => {
        const price = parseFloat(priceStr);
        try {
          const product = facade.createProduct(type, name, price);
          facade.addProductToOrder(product);
        } catch (e) {
          console.log(e.message);
        }
        showMenu();
        askChoice();
      });
    });
  });
}

function viewOrder() {
  console.log(facade.getCurrentOrderDetails());
  showMenu();
  askChoice();
}

function setPayment() {
  rl.question('Payment method (creditcard, paypal, banktransfer): ', (method) => {
    try {
      facade.setPaymentMethod(method);
    } catch (e) {
      console.log(e.message);
    }
    showMenu();
    askChoice();
  });
}

function placeOrder() {
  facade.placeOrder();
  showMenu();
  askChoice();
}

function viewSystemLog() {
  facade.getSystemLog();
  showMenu();
  askChoice();
}

rl.on('close', () => {
  console.log('Goodbye!');
  process.exit(0);
});

showMenu();
askChoice();
