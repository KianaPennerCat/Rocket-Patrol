class Spaceship extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y, texture, frame, points) {
        super(scene, x, y, texture, frame)
        scene.add.existing(this)
        this.points = points
        this.direction = Phaser.Math.Between(0, 1) ? 1 : -1
        this.moveSpeed = game.settings.spaceshipSpeed * this.direction
    }

    update() {
        this.x -= this.moveSpeed * this.direction
        if (this.x < -this.width || this.x > 640 + this.width) {
            this.reset()
        }
    }

    reset() {
        this.x = Phaser.Math.Between(640, 800)
        this.direction = Phaser.Math.Between(0,1) ? 1 : -1
        this.moveSpeed = game.settings.spaceshipSpeed * this.direction
    }
}
