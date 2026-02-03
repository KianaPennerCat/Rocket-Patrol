class Rocket extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y, texture) {
        super(scene, x, y, texture)
        scene.add.existing(this)
        this.isFiring = false
        this.moveSpeed = 2
        this.sfxShot = scene.sound.add('sfx-shot')
    }

    update() {
        if (keyLEFT.isDown && this.x > borderUISize + this.width) this.x -= this.moveSpeed
        if (keyRIGHT.isDown && this.x < 640 - borderUISize - this.width) this.x += this.moveSpeed

        if (Phaser.Input.Keyboard.JustDown(keyFIRE) && !this.isFiring) {
            this.isFiring = true
            this.sfxShot.play()
        }

        if (this.isFiring) {
            this.y -= this.moveSpeed
            if (this.y <= borderUISize * 3) this.reset()
        }
    }

    reset() {
        this.isFiring = false
        this.y = 432
    }
}
