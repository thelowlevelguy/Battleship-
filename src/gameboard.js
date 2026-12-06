import { Ship } from "./ship.js";

export class Gameboard {
    constructor(){
        this.board = this.#initBoard();
        this.ships = [];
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
    displayBoard(board) {
        board.replaceChildren();

        // Column header row (A-J)
        const colsDiv = document.createElement("div");
        colsDiv.className = "col-letter-block";
        const cols = "ABCDEFGHIJ";

        for (let i = 0; i < cols.length; i++) {
            const col = document.createElement("div");
            col.textContent = cols.charAt(i);
            col.className = "col-letter";
            colsDiv.appendChild(col);
        }
        board.appendChild(colsDiv);

        // Rows with row number + 10 cells
        for (let i = 0; i < this.board.length; i++) {
            const rowDiv = document.createElement("div");
            rowDiv.className = "board-row";

            const rowNumDiv = document.createElement("div");
            rowNumDiv.textContent = i;
            rowNumDiv.className = "row-number";
            rowDiv.appendChild(rowNumDiv);

            for (let j = 0; j < this.board[i].length; j++) {
                const cellDiv = document.createElement("div");
                cellDiv.className = "board-cell";
                cellDiv.dataset.row = i;
                cellDiv.dataset.col = j;

                const cellValue = this.board[i][j];
                if (cellValue === "miss") {
                    cellDiv.classList.add("cell-miss");
                } else if (cellValue && typeof cellValue === "object") {
                    cellDiv.classList.add("cell-ship");
                    if (cellValue.sunk ?? cellValue.isSunk?.()) {
                        cellDiv.classList.add("cell-sunk");
                    }
                }
                rowDiv.appendChild(cellDiv);
            }
            board.appendChild(rowDiv);
        }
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