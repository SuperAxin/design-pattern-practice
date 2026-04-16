interface Visitor {
  visitCircle(circle: Circle): void;
  visitRectangle(rect: Rectangle): void;
}

interface Shape {
  accept(visitor: Visitor): void;
}

class Circle implements Shape {
  constructor(public radius: number) {}

  accept(visitor: Visitor): void {
    visitor.visitCircle(this);
  }
}

class Rectangle implements Shape {
  constructor(public width: number, public height: number) {}

  accept(visitor: Visitor): void {
    visitor.visitRectangle(this);
  }
}