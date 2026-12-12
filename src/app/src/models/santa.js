export default class Santa {
  constructor(status, name, wish, unwish, id, note, annonceNote) {
    this.id = id;
    this.status = status;
    this.name = name;
    this.wish = wish;
    this.unwish = unwish;
    this.note = note;
    this.annonceNote = annonceNote;
  }
}