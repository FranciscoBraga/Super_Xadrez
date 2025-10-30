// Rook.js (Torre)
import { Piece } from './Piece.js';

export class Rook extends Piece {
    constructor(scene, logic, x, y, color) {
        super(scene, logic, x, y, 'rook', color, (color === 'white' ? 'rook_white' : 'rook_black'));
    }

    getValidMoves(pieceLayer, obstacleLayer) {
        let moves = [];
        // Lógica de movimento da torre (horizontal/vertical)
        // IMPORTANTE: A lógica deve parar se encontrar uma peça ou um 'true' em 'obstacleLayer'
        // ... (ex: loop para a direita)
        for (let x = this.boardX + 1; x < 8; x++) {
            if (obstacleLayer[this.boardY][x]) break; // Bateu no obstáculo
            if (pieceLayer[this.boardY][x]) {
                if (pieceLayer[this.boardY][x].color !== this.color) {
                    moves.push({ x: x, y: this.boardY }); // Pode capturar
                }
                break; // Bateu em outra peça
            }
            moves.push({ x: x, y: this.boardY }); // Casa vazia
        }
        // ... (repetir para as 3 outras direções)
        return moves;
    }
}