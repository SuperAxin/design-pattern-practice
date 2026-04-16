interface Image {
  display(): void;
}

// 真正物件
class RealImage implements Image {
  constructor(private filename: string) {
    console.log(`Loading image: ${filename}`);
  }

  display(): void {
    console.log(`Displaying ${this.filename}`);
  }
}

// 代理物件
class ImageProxy implements Image {
  private realImage: RealImage | null = null;

  constructor(private filename: string) {}

  display(): void {
    if (!this.realImage) {
      this.realImage = new RealImage(this.filename);
    }

    this.realImage.display();
  }

}


const image = new ImageProxy("photo.png");
console.log("App started");

// 第一次執行才載入圖片
image.display();

// 第二次不會再載入
image.display();