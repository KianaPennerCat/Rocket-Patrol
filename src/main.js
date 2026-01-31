/*
Name: Kiana Penner
Modification Title: Rocket Patrol: More like Rocket Poop

Time spent: Approximately 10 hours

Mods implemented:
1-Point Tier:
Track a high score that persists across scenes and display it in the UI 
Implement the 'FIRE' UI text from the original game 
Add your own (copyright-free) looping background music to the Play scene (keep the volume low and be sure that multiple instances of your music don't play when the game restarts) 
Implement the speed increase that happens after 30 seconds in the original game 
Create a new scrolling tile sprite for the background
Allow the player to control the Rocket after it's fired 
Total: 6 points

3-Point Tier:
Display the time remaining (in seconds) on the screen 
Create a new title screen (e.g., new artwork, typography, layout)
Implement parallax scrolling for the background 
Total: 9 points

5-Point Tier:
Use Phaser's particle emitter to create a particle explosion when the rocket hits the spaceship (5)
Total: 5 points

Total points: 20

Citations:
- Phaser 3
- Background music from Pixabay 
*/

let config = {
  type: Phaser.AUTO,
  width: 640,
  height: 480,
  scene: [ Menu, Play ]
}

let game = new Phaser.Game(config)

let keyFIRE, keyRESET, keyLEFT, keyRIGHT

let borderUISize = game.config.height / 15
let borderPadding = borderUISize / 3

// persistent high score
let highScore = 0
