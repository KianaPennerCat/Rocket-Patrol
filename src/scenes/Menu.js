class Menu extends Phaser.Scene {
  constructor() {
      super("menuScene")
  }

  preload() {
      this.load.image('rocket', './assets/rocket.png')
      this.load.image('spaceship', './assets/spaceship.png')
      this.load.image('starfield', './assets/starfield.png')
      this.load.audio('sfx-select', './assets/sfx-select.wav')
      this.load.audio('sfx-explosion', './assets/sfx-explosion.wav')
      this.load.audio('sfx-shot', './assets/sfx-shot.wav')
      this.load.audio(
        'bgm',
        './assets/dark-cyberpunk-i-free-background-music-i-free-music-lab-release-469493.mp3'
      )      

      this.load.spritesheet('explosion', './assets/explosion.png', {
          frameWidth: 64,
          frameHeight: 32,
          startFrame: 0,
          endFrame: 9
      })
  }

  create() {
    this.anims.create({
        key: 'explode',
        frames: this.anims.generateFrameNumbers('explosion', { start: 0, end: 9 }),
        frameRate: 30
    })

    let menuConfig = {
        fontFamily: 'Courier',
        fontSize: '28px',
        backgroundColor: '#222',
        color: '#00FFAA',
        padding: { top: 5, bottom: 5 },
        align: 'center'
    }

    this.add.text(
        game.config.width / 2,
        120,
        'ROCKET PATROL',
        menuConfig
    ).setOrigin(0.5)

    this.highScoreText = this.add.text(
        game.config.width / 2,
        170,
        `HIGH SCORE: ${highScore}`,
        menuConfig
    ).setOrigin(0.5)

    this.add.text(
        game.config.width / 2,
        240,
        '← NOVICE   → EXPERT',
        menuConfig
    ).setOrigin(0.5)

    this.add.text(
        game.config.width / 2,
        290,
        'MOVE: ← →   FIRE: F',
        menuConfig
    ).setOrigin(0.5)

    keyLEFT = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT)
    keyRIGHT = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT)
}


  update() {
      if (Phaser.Input.Keyboard.JustDown(keyLEFT)) {
          game.settings = { spaceshipSpeed: 3, gameTimer: 60000 }
          this.sound.play('sfx-select')
          this.scene.start('playScene')
      }
      if (Phaser.Input.Keyboard.JustDown(keyRIGHT)) {
          game.settings = { spaceshipSpeed: 4, gameTimer: 45000 }
          this.sound.play('sfx-select')
          this.scene.start('playScene')
      }
  }
}
