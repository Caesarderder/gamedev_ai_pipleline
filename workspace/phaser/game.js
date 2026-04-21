// Phaser 4 Game
const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'game-container',
    backgroundColor: '#1a1a2e',
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

const game = new Phaser.Game(config);

let cursors;
let player;

function preload() {
    // Load assets here: this.load.image('key', 'path/to/image.png');
}

function create() {
    cursors = this.input.keyboard.createCursorKeys();

    // Create player texture using Graphics
    const graphics = this.make.graphics({ x: 0, y: 0, add: false });
    graphics.fillStyle(0x00ff88, 1);
    graphics.fillRoundedRect(0, 0, 50, 50, 8);
    graphics.generateTexture('player', 50, 50);
    graphics.destroy();

    player = this.add.image(400, 300, 'player');

    // Instructions
    this.add.text(400, 50, 'Use Arrow Keys to Move', {
        fontSize: '20px',
        fill: '#888',
        fontFamily: 'Arial'
    }).setOrigin(0.5);
}

function update() {
    const speed = 5;

    if (cursors.left.isDown) {
        player.x -= speed;
    } else if (cursors.right.isDown) {
        player.x += speed;
    }

    if (cursors.up.isDown) {
        player.y -= speed;
    } else if (cursors.down.isDown) {
        player.y += speed;
    }

    player.x = Phaser.Math.Clamp(player.x, 25, 775);
    player.y = Phaser.Math.Clamp(player.y, 25, 575);
}
