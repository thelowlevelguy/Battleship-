import { Gameboard } from "./gameboard.js";
import { Player } from "./player.js";
import "./style.css"

const p = new Player("x")
const p1 = p.player1;
const p2 = p.player2;

const p1board = document.getElementById("player1-board")
const p1row = document.getElementById("row-nump1")
p1.gameboard.displayBoard(p1board, p1row)

const p2board = document.getElementById("player2-board")
const p2row = document.getElementById("row-nump2")
p2.gameboard.displayBoard(p2board, p2row)