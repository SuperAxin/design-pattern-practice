interface FileSystemItem {
  show(indent?: string): void;
}

class Folder implements FileSystemItem {
  private children: FileSystemItem[] = [];

  constructor(private name: string) {}

  add(item: FileSystemItem) {
    this.children.push(item);
  }

  show(indent: string = "") {
    console.log(indent + "📁 " + this.name);

    this.children.forEach(child => {
      child.show(indent + "  ");
    });
  }
}

class FileItem implements FileSystemItem {
  constructor(private name: string) {}

  show(indent: string = "") {
    console.log(indent + "📄 " + this.name);
  }
}

const root = new Folder("root");

const fileItem1 = new FileItem("file1.txt");
const fileItem2 = new FileItem("file2.txt");

const subFolder = new Folder("sub");
subFolder.add(new FileItem("file3.txt"));

root.add(fileItem1);
root.add(fileItem2);
root.add(subFolder);

root.show();