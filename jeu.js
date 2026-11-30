
class MenuScene extends Phaser.Scene {
  constructor() {
    super("menu");
  }
 
  create() {
    const { width, height } = this.scale;
    this.add.text(width / 2, height / 2 - 30, "Jeu de Memory 🃏​", {
      fontSize: "47px", color: "#ba8bdb", fontStyle: "bold",
    }).setOrigin(0.5);
    this.add.text(width / 2, height / 2 + 30, "Espace ou clic pour jouer​", {
      fontSize: "24px", color: "#ff9500",
    }).setOrigin(0.5);
  }
}
 
// Toujours en fin de fichier, après les classes
const config = {
  type: Phaser.AUTO,
  width: 1280,
  height: 550,
  parent: "jeu",
  backgroundColor: "#fce4c9",
  physics: { default: "arcade", arcade: { debug: false } },
  scene: [MenuScene],
};
 
new Phaser.Game(config);
