// GameScene.js
import { GameLogic } from './GameLogic.js';
import { Rook } from './Rook.js';
import { Pawn } from './Pawn.js';
import { Lion } from './Lion.js'; // Importa sua peça!

export class GameScene extends Phaser.Scene {
    constructor() {
        super('GameScene');
        this.gameLogic = null;
        this.selectedPiece = null;
        this.boardSprites = null; // Grupo para os quadrados do tabuleiro
    }

    preload() {
        // Requisito 4: Carregar assets
        // Tabuleiro
        this.load.image('board_light', 'assets/board_light.png');
        this.load.image('board_dark', 'assets/board_dark.png');
        
        // Peças (exemplo)
        this.load.image('rook_white', 'assets/rook_white.png');
        this.load.image('rook_black', 'assets/rook_black.png');
        this.load.image('lion_white', 'assets/lion_white.png'); // Sprite do Leão
        // ... carregar todas as outras peças

        // Obstáculo
        this.load.image('obstacle', 'assets/obstacle_rock.png');
        
        // Poderes
        this.load.image('powerup_queen', 'assets/powerup_queen.png');

        // Sons
        this.load.audio('move_sound', 'assets/sounds/move.wav');
        this.load.audio('capture_sound', 'assets/sounds/capture.wav');
        this.load.audio('powerup_sound', 'assets/sounds/powerup.wav');
        
        // Animações (ex: captura)
        this.load.spritesheet('explosion', 'assets/anims/explosion.png', {
            frameWidth: 64, frameHeight: 64
        });
    }

    create() {
        this.gameLogic = new GameLogic();
        this.boardSprites = this.add.group();
        this.drawBoard();
        
        // Placeholder para suas animações
        this.anims.create({
            key: 'explode_anim',
            frames: this.anims.generateFrameNumbers('explosion', { start: 0, end: 12 }),
            frameRate: 20,
            hideOnComplete: true
        });

        this.setupPieces();
        this.setupObstacles(); // Exemplo
        this.setupInput();
        
        // Exemplo: Game Over após 30 segundos (só para testar a cena)
        // this.time.delayedCall(30000, () => {
        //     this.scene.start('GameOverScene', { winner: 'Brancas (por tempo)' });
        // });
    }

    drawBoard() {
        for (let y = 0; y < 8; y++) {
            for (let x = 0; x < 8; x++) {
                const isLight = (x + y) % 2 === 0;
                const key = isLight ? 'board_light' : 'board_dark';
                const sprite = this.add.sprite(x * 64 + 32, y * 64 + 32, key);
                sprite.data.set('boardX', x);
                sprite.data.set('boardY', y);
                this.boardSprites.add(sprite);
            }
        }
        // Tornar os quadrados do tabuleiro clicáveis (para mover)
        this.boardSprites.getChildren().forEach(square => {
            square.setInteractive();
        });
    }

    setupPieces() {
        // Aqui instanciamos as peças. Elas se auto-adicionam na cena (ver construtor 'Piece')
        // Peças Brancas
        const r1_w = new Rook(this, this.gameLogic, 0, 7, 'white');
        const r2_w = new Rook(this, this.gameLogic, 7, 7, 'white');
        this.gameLogic.pieceLayer[7][0] = r1_w;
        this.gameLogic.pieceLayer[7][7] = r2_w;
        
        // Sua peça customizada!
        const l1_w = new Lion(this, this.gameLogic, 3, 7, 'white');
        this.gameLogic.pieceLayer[7][3] = l1_w;
        
        // ... setup de todas as outras peças (Peões, Bispos, etc.)
    }
    
    setupObstacles() {
        // Adiciona um obstáculo no meio
        const x = 4, y = 4;
        this.gameLogic.obstacleLayer[y][x] = true;
        this.add.sprite(x * 64 + 32, y * 64 + 32, 'obstacle').setDepth(1);
    }
    
    setupInput() {
        // Drag and Drop (o mais visual)
        this.input.on('dragstart', (pointer, gameObject) => {
            this.selectedPiece = gameObject.data.get('pieceObject');
            gameObject.setDepth(10); // Traz para frente
            this.highlightValidMoves(this.selectedPiece);
        });

        this.input.on('drag', (pointer, gameObject, dragX, dragY) => {
            gameObject.setPosition(dragX, dragY);
        });

        this.input.on('dragend', (pointer, gameObject) => {
            this.clearHighlights();
            gameObject.setDepth(2); // Retorna profundidade normal
            
            const targetX = Math.floor(pointer.x / 64);
            const targetY = Math.floor(pointer.y / 64);
            
            const success = this.gameLogic.tryMovePiece(this.selectedPiece, targetX, targetY);
            
            if (success) {
                // Sucesso! Animar o movimento
                this.animatePieceMove(gameObject, targetX, targetY);
                this.sound.play('move_sound');
            } else {
                // Falha (movimento inválido). Retorna ao local original
                this.animatePieceMove(gameObject, this.selectedPiece.boardX, this.selectedPiece.boardY);
            }
            this.selectedPiece = null;
        });

        // Lógica de clique alternativa (clicar na peça, depois clicar no quadrado)
        // (O Drag-and-drop acima é mais intuitivo)
    }

    highlightValidMoves(piece) {
        // Pega os movimentos válidos da LÓGICA
        const moves = piece.getValidMoves(this.gameLogic.pieceLayer, this.gameLogic.obstacleLayer);
        
        this.boardSprites.getChildren().forEach(square => {
            const sqX = square.data.get('boardX');
            const sqY = square.data.get('boardY');
            
            if (moves.some(move => move.x === sqX && move.y === sqY)) {
                square.setTint(0x00ff00); // Verde para movimento
            }
        });
    }

    clearHighlights() {
        this.boardSprites.getChildren().forEach(square => square.clearTint());
    }
    
    animatePieceMove(sprite, boardX, boardY) {
        this.tweens.add({
            targets: sprite,
            x: boardX * 64 + 32,
            y: boardY * 64 + 32,
            duration: 250,
            ease: 'Power2'
        });
    }
}