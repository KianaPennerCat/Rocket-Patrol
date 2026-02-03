class Play extends Phaser.Scene {
    constructor() {
        super("playScene")
    }

    create() {
        // parallax backgrounds
        this.bgFar = this.add.tileSprite(0, 0, 640, 480, 'starfield').setOrigin(0)
        this.bgNear = this.add.tileSprite(0, 0, 640, 480, 'starfield').setOrigin(0).setAlpha(0.5)

        // UI borders
        this.add.rectangle(0, borderUISize + borderPadding, 640, borderUISize * 2, 0x00FF00).setOrigin(0)
        this.add.rectangle(0, 0, 640, borderUISize, 0xFFFFFF).setOrigin(0)
        this.add.rectangle(0, 480 - borderUISize, 640, borderUISize, 0xFFFFFF).setOrigin(0)
        this.add.rectangle(0, 0, borderUISize, 480, 0xFFFFFF).setOrigin(0)
        this.add.rectangle(640 - borderUISize, 0, borderUISize, 480, 0xFFFFFF).setOrigin(0)
        
        if (!this.sound.get('bgm')) {
            this.bgm = this.sound.add('bgm', {
                loop: true,
                volume: 0.2
            })
            this.bgm.play()
        }
        
        this.p1Rocket = new Rocket(this, 320, 432, 'rocket')

        this.ship01 = new Spaceship(this, 700, 120, 'spaceship', 0, 30)
        this.ship02 = new Spaceship(this, 700, 180, 'spaceship', 0, 20)
        this.ship03 = new Spaceship(this, 700, 240, 'spaceship', 0, 10)

        keyFIRE = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F)
        keyRESET = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.R)
        keyLEFT = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT)
        keyRIGHT = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT)

        this.p1Score = 0

        let uiConfig = {
            fontFamily: 'Courier',
            fontSize: '20px',
            backgroundColor: '#F3B141',
            color: '#843605',
            padding: { top: 5, bottom: 5 }
        }

        this.scoreText = this.add.text(
            borderUISize + borderPadding,
            borderUISize + borderPadding,
            'Score: 0',
            uiConfig
        )

        this.fireText = this.add.text(
            game.config.width / 2,
            borderUISize + borderPadding,
            'FIRE',
            uiConfig
        ).setOrigin(0.5, 0)

        this.timeText = this.add.text(
            game.config.width - borderUISize - borderPadding,
            borderUISize + borderPadding,
            `Time: ${game.settings.gameTimer / 1000}`,
            uiConfig
        ).setOrigin(1, 0)

        this.startTime = this.time.now
        this.gameOver = false

        // speed increase after 30 seconds
        this.time.delayedCall(30000, () => {
            this.ship01.moveSpeed++
            this.ship02.moveSpeed++
            this.ship03.moveSpeed++
        })

        this.clock = this.time.delayedCall(game.settings.gameTimer, () => {
            if (this.scoreCommitted) return
            this.scoreCommitted = true
        
            this.gameOver = true
        
            if (this.p1Score > highScore) {
                highScore = this.p1Score
            }
        
            this.add.text(
                game.config.width / 2,
                game.config.height / 2,
                'GAME OVER',
                uiConfig
            ).setOrigin(0.5)
        
            this.add.text(
                game.config.width / 2,
                game.config.height / 2 + 40,
                `FINAL SCORE: ${this.p1Score}`,
                uiConfig
            ).setOrigin(0.5)
        
            this.add.text(
                game.config.width / 2,
                game.config.height / 2 + 80,
                'Press R to Restart',
                uiConfig
            ).setOrigin(0.5)
        })        
    }

    update() {
        if (this.gameOver) {
            if (Phaser.Input.Keyboard.JustDown(keyRESET)) {
                this.scene.start("menuScene")
            }
            return
        }        

        this.bgFar.tilePositionX -= 1
        this.bgNear.tilePositionX -= 3

        this.p1Rocket.update()
        this.ship01.update()
        this.ship02.update()
        this.ship03.update()

        let remaining = Math.max(
            0,
            Math.floor(this.clock.getRemainingSeconds())
        )
        this.timeText.text = `Time: ${remaining}`        
        

        if (this.checkCollision(this.p1Rocket, this.ship01)) this.hitShip(this.ship01)
        if (this.checkCollision(this.p1Rocket, this.ship02)) this.hitShip(this.ship02)
        if (this.checkCollision(this.p1Rocket, this.ship03)) this.hitShip(this.ship03)
    }

    checkCollision(r, s) {
        return r.x < s.x + s.width &&
               r.x + r.width > s.x &&
               r.y < s.y + s.height &&
               r.y + r.height > s.y
    }

    hitShip(ship) {
        if (!ship.active) return
        ship.active = false
    
        this.p1Rocket.reset()
        ship.alpha = 0
    
        // sprite explosion animation
        let boom = this.add.sprite(ship.x, ship.y, 'explosion').setOrigin(0.5)
        boom.anims.play('explode')
    
        // particle burst (your existing mod)
        const particles = this.add.particles(ship.x, ship.y, 'explosion', {
            speed: { min: -100, max: 100 },
            lifespan: 400,
            quantity: 20,
            scale: { start: 0.5, end: 0 },
            blendMode: 'ADD'
        })
    
        // when animation finishes
        boom.on('animationcomplete', () => {
            ship.reset()
            ship.alpha = 1
            ship.active = true
            boom.destroy()
            particles.destroy()
        })
    
        this.p1Score += ship.points
        this.scoreText.text = `Score: ${this.p1Score}`
        this.sound.play('sfx-explosion')
    }
}    