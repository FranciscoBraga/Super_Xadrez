// Piece.js (Classe Base)
export class Piece {
    constructor(scene, logic, x, y, type, color, spriteKey) {
        this.scene = scene;
        this.logic = logic;
        this.boardX = x;
        this.boardY = y;
        this.type = type;
        this.color = color;
        
        // Propriedades para seus requisitos!
        this.effects = []; // Lista de poderes ativos (ex: 'QUEEN_MOVES')
        this.immunities = []; // Lista de tipos que NÃO podem capturar esta peça

        // A parte do Phaser (Visão)
        // (x, y do sprite no canvas, não no tabuleiro)
        this.sprite = scene.add.sprite(x * 64 + 32, y * 64 + 32, spriteKey).setInteractive();
        scene.input.setDraggable(this.sprite);
        
        this.sprite.data.set('pieceObject', this); // Linka o sprite ao objeto lógico
    }
    
    // Método a ser sobrescrito por cada peça (Peão, Torre, etc.)
    getValidMoves(pieceLayer, obstacleLayer) {
        // Esta é a parte complexa.
        // Deve checar 'this.effects'
        // Deve checar 'pieceLayer' para bloqueio por outras peças
        // DEVE CHECAR 'obstacleLayer' PARA BLOQUEIO (Seu Requisito 1)
        console.warn("getValidMoves() não implementado para a peça base!");
        return [];
    }
    
    // Requisito 2: Poderes
    applyEffect(effect) {
        // effect = { type: 'QUEEN_MOVES', duration: 3 }
        this.effects.push(effect);
        console.log(`${this.type} ganhou o efeito ${effect.type} por ${effect.duration} turnos.`);
        // (A cena pode adicionar um feedback visual, como um brilho)
    }
    
    // Requisito 3: Novas Peças (Imunidade)
    isImmuneTo(attackerType) {
        return this.immunities.includes(attackerType);
    }

    setPosition(newX, newY) {
        this.boardX = newX;
        this.boardY = newY;
        // (Aqui a cena do Phaser fará o TWEEN do this.sprite para a nova posição)
    }

    destroy() {
        this.sprite.destroy();
        // (logica para remover a si mesmo do pieceLayer)
    }
}