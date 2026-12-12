export default class User {
  constructor(id, name, wish, unwish, adminLevel) {
    this.adminLevel = adminLevel;
    this.id = id;
    this.name = name;
    this.wish = wish;
    this.unwish = unwish;
  }
}