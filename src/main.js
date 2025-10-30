import Phaser from 'phaser';

// Importe suas cenas (como as que eu desenhei antes)
// import { MainMenuScene } from './MainMenuScene.js';
// import { GameScene } from './GameScene.js';
// import { GameOverScene } from './GameOverScene.js';

const config = {
    type: Phaser.AUTO, // Phaser decide se usa WebGL ou Canvas
    width: 8 * 64,     // 512 pixels (8 casas de 64px)
    height: 8 * 64,    // 512 pixels
    backgroundColor: '#333333',
    parent: 'app',     // ID do div no index.html onde o jogo vai entrar
    scene: [
        // MainMenuScene,  // Descomente quando criar os arquivos
        // GameScene,
        // GameOverScene
        
        // --- Cena de Teste Simples ---
        // Adicione esta cena por enquanto para ver se o Phaser funciona
        {
            key: 'boot',
            preload: function() {
                this.load.image('rook_white', 'https://i.imgur.com/lam0b0k.png'); // Imagem de teste
            },
            create: function() {
                this.add.text(256, 50, 'Phaser com Vite Funciona!', { fontSize: '24px', fill: '#fff' }).setOrigin(0.5);
                this.add.sprite(256, 256, 'rook_white');
            }
        }
    ]
};

// Encontre o div no index.html
const gameContainer = document.querySelector('#app');
// Limpe o conteúdo padrão do Vite (o <H1>, etc.)
gameContainer.innerHTML = ''; 

// Inicie o jogo
new Phaser.Game(config);