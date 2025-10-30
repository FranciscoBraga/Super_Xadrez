// Lion.js (Sua Peça Customizada - Requisito 3)
import { Piece } from './Piece.js';

export class Lion extends Piece {
    constructor(scene, logic, x, y, color) {
        super(scene, logic, x, y, 'lion', color, (color === 'white' ? 'lion_white' : 'lion_black'));
        
        // Imunidade: Não pode ser morta pela torre
        this.immunities.push('rook'); 
    }

    getValidMoves(pieceLayer, obstacleLayer) {
        let moves = [];
        // Lógica: Anda 2 casas em todas as direções
        const directions = [
            {x: 0, y: 2}, {x: 0, y: -2}, {x: 2, y: 0}, {x: -2, y: 0},
            {x: 2, y: 2}, {x: 2, y: -2}, {x: -2, y: 2}, {x: -2, y: -2}
        ];
        
        for(const dir of directions) {
            const newX = this.boardX + dir.x;
            const newY = this.boardY + dir.y;
            
            // Checa se está dentro do tabuleiro
            if (newX >= 0 && newX < 8 && newY >= 0 && newY < 8) {
                // Checa se há obstáculo NO CAMINHO (ex: a 1 casa de dist)
                const midX = this.boardX + dir.x / 2;
                const midY = this.boardY + dir.y / 2;
                if(obstacleLayer[midY][midX]) continue; // Caminho bloqueado
                
                // Checa a casa final
                const target = pieceLayer[newY][newX];
                if (!target) {
                    moves.push({ x: newX, y: newY }); // Vazio
                } else if (target.color !== this.color) {
                    moves.push({ x: newX, y: newY }); // Captura
                }
            }
        }
        return moves;
    }
}