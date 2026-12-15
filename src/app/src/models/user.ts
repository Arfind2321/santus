export default class User {
  public id: string;
  public name: string;
  public wish: string;
  public unwish: string;
  public adminLevel: number;

  constructor(id: string, name: string, wish: string, unwish: string, adminLevel: number) {
    this.adminLevel = adminLevel;
    this.id = id;
    this.name = name;
    this.wish = wish;
    this.unwish = unwish;
  }
}