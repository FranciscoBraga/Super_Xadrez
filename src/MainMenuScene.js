// MainMenuScene.js
export class MainMenuScene extends Phaser.Scene {
    constructor() { super('MainMenuScene'); }
    preload() {
        this.load.image('background', 'assets/menu_bg.png');
    }
    create() {
        this.add.image(400, 300, 'background'); // (assumindo tela 800x600)
        this.add.text(400, 200, 'XADREZ TÁTICO', { fontSize: '48px', fill: '#fff' }).setOrigin(0.5);
        
        const playButton = this.add.text(400, 350, 'Jogar', { fontSize: '32px', fill: '#0f0' })
            .setOrigin(0.5)
            .setInteractive()
            .setPadding(10)
            .setStyle({ backgroundColor: '#111' });
            
        playButton.on('pointerdown', () => {
            this.scene.start('GameScene');
        });
    }
}

// GameOverScene.js
export class GameOverScene extends Phaser.Scene {
    constructor() { super('GameOverScene'); }
    
    create(data) { // data é passado por this.scene.start('GameOverScene', { winner: '...' })
        this.add.rectangle(400, 300, 800, 600, 0x000000, 0.7); // Fundo escuro
        this.add.text(400, 250, 'FIM DE JOGO', { fontSize: '48px', fill: '#fff' }).setOrigin(0.5);
        
        this.add.text(400, 320, `${data.winner} venceram!`, { fontSize: '32px', fill: '#ff0' }).setOrigin(0.5);

        const playAgainButton = this.add.text(400, 450, 'Jogar Novamente', { fontSize: '28px', fill: '#0f0' })
            .setOrigin(0.5)
            .setInteractive()
            .setPadding(10)
            .setStyle({ backgroundColor: '#111' });
            
        playAgainButton.on('pointerdown', () => {
            this.scene.start('GameScene'); // Reinicia o jogo
        });
    }
}