import MainScene from "./MainScene.js";

const config = {
    width: 512,
    height: 512,
    backgroundColor:'#333333',
    type: Phaser.AUTO,
    parent:'adventure-game',
    scene:[MainScene],
    scale: {
    zoom: 1,
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
    },
    physics:{
        default: 'matter',
        matter:{
            debug:true,
            showStaticBody: true,
            gravity : {
                y:0
            }
        }
    },
    plugins:{
        scene:[
            {
                key: 'MatterCollision',
                plugin: PhaserMatterCollisionPlugin.default,
                mapping: 'matterCollision'
            }
        ]
    }
}