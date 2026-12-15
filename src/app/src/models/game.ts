export default class Game {
  public started: boolean;
  public players: Array<any>;

  constructor(started: boolean, players: Array<any>) {
    this.started = started;
    this.players = players;
  }
}