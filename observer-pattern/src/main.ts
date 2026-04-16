// 也叫發布/訂閱模式

interface Observer {
  update(message: string): void;
}

class Subject {
  private observers: Observer[] = [];

  subscribe(observer: Observer) {
    this.observers.push(observer);
  }

  unsubscribe(observer: Observer) {
    this.observers = this.observers.filter(o => o !== observer);
  }

  notify(message: string) {
    for (const observer of this.observers) {
      observer.update(message);
    }
  }
}

class User implements Observer {
  constructor(private name: string) {}

  update(message: string): void {
    console.log(`${this.name} received: ${message}`);
  }
}

const channel = new Subject();

const user1 = new User("Alice");
const user2 = new User("Bob");

channel.subscribe(user1);
channel.subscribe(user2);

channel.notify("New video uploaded!");