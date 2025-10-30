// GameLogic.js
export class GameLogic {
    constructor() {
        // Camada 1: As peças
        // Guarda referências aos objetos 'Piece'
        this.pieceLayer = this.createEmptyBoard(); // new Array(8).fill(null).map(() => new Array(8).fill(null));
        
        // Camada 2: Obstáculos (Seu Requisito 1)
        // Guarda 'true' se houver um bloqueio
        this.obstacleLayer = this.createEmptyBoard(); 

        // Camada 3: Poderes (Seu Requisito 2)
        // Guarda referências a objetos 'PowerUp'
        this.powerUpLayer = this.createEmptyBoard();
        
        this.currentPlayer = 'white';
        // ... mais lógica de estado (check, checkmate)
    }

    createEmptyBoard() {
        return new Array(8).fill(null).map(() => new Array(8).fill(null));
    }

    // Função que tenta mover uma peça
    tryMovePiece(piece, targetX, targetY) {
        const validMoves = piece.getValidMoves(this.pieceLayer, this.obstacleLayer);
        
        if (validMoves.some(move => move.x === targetX && move.y === targetY)) {
            // Lógica de captura, checagem de poderes, etc.
            // ...
            // Move a peça no modelo
            const oldX = piece.boardX;
            const oldY = piece.boardY;
            
            // Verifica se havia um poder na casa
            const powerUp = this.powerUpLayer[targetY][targetX];
            if (powerUp) {
                piece.applyEffect(powerUp.effect);
                this.powerUpLayer[targetY][targetX] = null; // Consome o poder
            }

            // Lógica de captura (com checagem de imunidade!)
            const targetPiece = this.pieceLayer[targetY][targetX];
            if (targetPiece) {
                if (targetPiece.isImmuneTo(piece.type)) {
                    console.warn(`Movimento inválido: ${targetPiece.type} é imune a ${piece.type}!`);
                    return false; // Não pode capturar
                }
                targetPiece.destroy(); // (destrói o objeto e seu sprite)
            }
            
            this.pieceLayer[targetY][targetX] = piece;
            this.pieceLayer[oldY][oldX] = null;
            piece.setPosition(targetX, targetY);
            
            this.switchTurn();
            return true; // Movimento bem-sucedido
        }
        return false; // Movimento inválido
    }
    
    switchTurn() {
        this.currentPlayer = (this.currentPlayer === 'white') ? 'black' : 'white';
        // ... lógica para atualizar durações de efeitos
    }
}