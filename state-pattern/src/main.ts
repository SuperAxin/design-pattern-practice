class Player {
  private state: PlayerState;

  constructor() {
    this.state = new StoppedState();
  }

  setState(state: PlayerState) {
    this.state = state;
  }

  play() {
    this.state.play(this);
  }

  pause() {
    this.state.pause(this);
  }

  stop() {
    this.state.stop(this);
  }
}

interface PlayerState {
  play(player: Player): void;
  pause(player: Player): void;
  stop(player: Player): void;
}

class PlayingState implements PlayerState {
  play() {
    console.log("Already playing");
  }

  pause(player: Player) {
    console.log("⏸️ Pause");
    player.setState(new PausedState());
  }

  stop(player: Player) {
    console.log("⏹️ Stop");
    player.setState(new StoppedState());
  }
}

class PausedState implements PlayerState {
  play(player: Player) {
    console.log("▶️ Resume playing");
    player.setState(new PlayingState());
  }

  pause() {
    console.log("Already paused");
  }

  stop(player: Player) {
    console.log("⏹️ Stop");
    player.setState(new StoppedState());
  }
}

class StoppedState implements PlayerState {
  play(player: Player) {
    console.log("▶️ Start playing");
    player.setState(new PlayingState());
  }

  pause() {
    console.log("❌ Can't pause");
  }

  stop() {
    console.log("Already stopped");
  }
}

const player = new Player();

player.play();  // ▶️ Start playing
player.pause(); // ⏸️ Pause
player.play();  // ▶️ Resume playing
player.stop();  // ⏹️ Stop