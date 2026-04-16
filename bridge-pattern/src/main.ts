interface Device {
  turnOn(): void;
  turnOff(): void;
  setVolume(volume: number): void;
}

class TV implements Device {
  turnOn() {
    console.log("TV on");
  }
  turnOff() {
    console.log("TV off");
  }
  setVolume(volume: number) {
    console.log("TV volume:", volume);
  }
}

class Radio implements Device {
  turnOn() {
    console.log("Radio on");
  }
  turnOff() {
    console.log("Radio off");
  }
  setVolume(volume: number) {
    console.log("Radio volume:", volume);
  }
}

class RemoteControl {
  protected device: Device;

  constructor(device: Device) {
    this.device = device;
  }

  togglePower() {
    this.device.turnOn();
  }
}

// 擴展抽象
class AdvancedRemote extends RemoteControl {
  mute() {
    this.device.setVolume(0);
  }
}

const tv = new TV();
const remote = new AdvancedRemote(tv);

remote.togglePower();
remote.mute();

const radio = new Radio();
const radioRemote = new AdvancedRemote(radio);

radioRemote.togglePower();
radioRemote.mute();