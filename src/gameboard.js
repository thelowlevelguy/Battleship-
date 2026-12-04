import { useDebugValue } from "react";
import { Ship } from "./ship";

export class Gameboard {
    constructor(){
        this.board = this.#initBoard();
        this.ships = [];
        //this.missedAttacks = [];
    }

    #initBoard(){
        //the game is a 10x10
        let board = [];
        for (let i = 0; i < 10; i++){
            const b = new Array(10);
            board.push(b);
        }
        return board;
    }
    
    //Display the board
    displayBoard(){

    }

    //place ships
    placeShip(cx, cy, length, vertAlign){
        const ship = new Ship(length)
        for (let i = 0; i < length; i++){
            const fx = vertAlign ? cx + i : cx;
            const fy = vertAlign ? cy : cy + i;

            if (fx >= 10 || fy >= 10) return
            if (this.board[fx][fy] !== undefined ) return 

            this.board[fx][fy] = ship;
        }
     
        this.ships.push(ship)

    }

    //mark the ship at the given position as hit
    receiveAttack(x, y){
        const ship = this.board[x][y];
        if (ship == undefined) {
            this.markMissAttack(x, y)
            return false;
        }else if (ship !== "miss"){
            ship.hit();
            return true;
        }
    }

    //mark missed attack on the board
    markMissAttack(x, y){
        this.board[x][y] = "miss";
    }

    //report either all ship are hit.
    allSunk(){
        console.log(this.ships)
        return this.ships.every((ship) => ship.sunk === true)
    }
}