export default class MainScene extends Phaser.Scene {
    constructor() {
        super("MainScene");
    }   
    preload() {
        console.log ("Pré-chargement");
        this.load.atlas('perso','../assets/perso/perso.png','../assets/perso/perso_atlas.json');
        this.load.animation('perso_anim','../assets/perso/perso_anim.json');
    }
    create() {
        console.log ("Création");
        this.player = new Phaser.Physics.Matter.Sprite(this.matter.world);
        this.inputKeys = this.input.keyboard.addKeys({
        up : Phaser.Input.Keyboard.KeyCodes.Z,
        down : Phaser.Input.Keyboard.KeyCodes.S,
        left : Phaser.Input.Keyboard.KeyCodes.Q,
        right : Phaser.Input.Keyboard.KeyCodes.D,
        });
        this.player = new Phaser.Physics.Matter.Sprite(this.matter.world, 0, 0, 'perso', 'idle_left_anim');
        this.add.existing(this.player);
    }
    update() {
        console.log("Mise à jour");
        const speed = 2.5;
        let playerVelocity = new Phaser.Math.Vector2();
        if(this.inputKeys.left.isDown) {
        playerVelocity.x = -1;
        } else if(this.inputKeys.right.isDown) {
playerVelocity.x = 1;
        }
        if(this.inputKeys.up.isDown) {
        playerVelocity.y = -1;
        } else if(this.inputKeys.down.isDown) {
        playerVelocity.y = 1;
        }    
        playerVelocity.scale(speed);
        this.player.setVelocity(playerVelocity.x, playerVelocity.y);   
        this.player.anims.play('walk_left_anim', true);
        
    }
    //normalize(
        /*playerVelocity.normalize();
        playerVelocity.scale(speed);
        this.player.setVelocity(playerVelocity.x, playerVelocity.y);*/
    //)
}
