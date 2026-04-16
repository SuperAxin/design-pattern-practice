// 透過 getInstance 才建立實例
class LazySingleton {
  private static instance: LazySingleton;

  // 不能讓外面 new
  private constructor() {
  }

  static getInstance(): LazySingleton {
    if (!LazySingleton.instance) {
      LazySingleton.instance = new LazySingleton();
    }
    return LazySingleton.instance;
  }

  sayHello() {
    console.log("Hello from singleton");
  }
}

// 載入 class 即建立實例
class HungrySingleton {
  private static instance: HungrySingleton = new HungrySingleton();

  private constructor() {
    console.log("Instance created");
  }

  public static getInstance(): LazySingleton {
    return this.instance;
  }

  sayHello() {
    console.log("Hello from singleton");
  }
}

// 使用
const a = LazySingleton.getInstance();
const b = LazySingleton.getInstance();

console.log(a === b); // true ✅（同一個實例）

a.sayHello();

// 可用在連線池或 logger, 避免重複創建