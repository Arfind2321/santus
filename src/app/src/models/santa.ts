export default class Santa {
  public id: string;
  public status: number;
  public name: string;
  public wish: string;
  public unwish: string;
  public note: string;
  public uid: string;
  public annonceNote: boolean;

  constructor(status: number, name: string, wish: string, unwish: string, id: string, note: string, annonceNote: boolean, uid: string) {
    this.id = id;
    this.status = status;
    this.name = name;
    this.wish = wish;
    this.unwish = unwish;
    this.note = note;
    this.annonceNote = annonceNote;
    this.uid = uid;
  }
}