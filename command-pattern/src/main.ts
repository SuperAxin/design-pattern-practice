// 本質上就是把一個動作包成物件, 也常用在遊戲操作

interface Command {
  execute(): void;
}

class Light {
  on() {
    console.log("Light ON");
  }

  off() {
    console.log("Light OFF");
  }
}

class LightOnCommand implements Command {
  constructor(private light: Light) {}

  execute(): void {
    this.light.on();
  }
}

class LightOffCommand implements Command {
  constructor(private light: Light) {}

  execute(): void {
    this.light.off();
  }
}

class RemoteControl {
  submit(command: Command) {
    command.execute();
  }
}

const light = new Light();

const onCommand = new LightOnCommand(light);
const offCommand = new LightOffCommand(light);

const remote = new RemoteControl();

remote.submit(onCommand);
remote.submit(offCommand);