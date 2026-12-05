import { Gameboard } from "./gameboard.js";
import "./style.css"

export class Player {
    constructor(player1="real", player2="computer", ){
        this.player1 = {
            gameboard : new Gameboard(),
            type: player1
        }
        this.player2 = {
            gameboard : new Gameboard(),
            type : player2,
        }
    }
}