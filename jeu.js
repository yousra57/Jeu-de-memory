
class MenuScene extends Phaser.Scene {
  constructor() {
    super("menu");
  }
 
  create() {
    const { width, height } = this.scale;
    this.add.text(width / 2, height / 2 - 30, "Jeu de Memory 🃏​", {
      fontSize: "47px", color: "#ba8bdb", fontStyle: "bold",
    }).setOrigin(0.5);


    // Création du texte qui servira de bouton
    const bouton = this.add.text(width / 2, height / 2 + 30, "Clic pour jouer​", {
        fontSize: '25px',
        fill: '#fee900',
        backgroundColor: '#9d5fc9',
        padding: { x: 20, y: 10 },
    })
    .setOrigin(0.5)
    .setInteractive({ useHandCursor: true }); // Affiche le curseur main au survol

    // Effet au survol de la souris
    bouton.on('pointerover', () => {
        bouton.setStyle({ fill: '#fee900', backgroundColor: '#694186' });
    });

    // Retour à la normale quand la souris quitte le bouton
    bouton.on('pointerout', () => {
        bouton.setStyle({ fill: '#fee900', backgroundColor: '#9d5fc9' });
    });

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
