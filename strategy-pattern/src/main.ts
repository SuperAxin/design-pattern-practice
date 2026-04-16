interface PaymentStrategy {
  pay(amount: number): void;
}

class CreditCardPayment implements PaymentStrategy {
  pay(amount: number): void {
    console.log(`Paid ${amount} using Credit Card`);
  }
}

class PayPalPayment implements PaymentStrategy {
  pay(amount: number): void {
    console.log(`Paid ${amount} using PayPal`);
  }
}

class ApplePayPayment implements PaymentStrategy {
  pay(amount: number): void {
    console.log(`Paid ${amount} using Apple Pay`);
  }
}

class PaymentContext {
  private strategy: PaymentStrategy;

  constructor(strategy: PaymentStrategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy: PaymentStrategy) {
    this.strategy = strategy;
  }

  checkout(amount: number) {
    this.strategy.pay(amount);
  }
}

function main() {
  const context = new PaymentContext(new CreditCardPayment());
  context.checkout(1000);

  context.setStrategy(new PayPalPayment());
  context.checkout(2000);

  context.setStrategy(new ApplePayPayment());
  context.checkout(3000);
}

main();