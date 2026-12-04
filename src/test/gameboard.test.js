import { Gameboard } from "../gameboard";

describe("Gameboard", () => {
    let board;

    beforeEach(() => {
        board = new Gameboard();
    })

    describe("ship placement", () => {
        test('places a ship horizontally across consecutives coordinates', () => {
            board.placeShip(2, 3, 3, false);
            
            expect(board.receiveAttack(2, 3)).toBe(true);
            expect(board.receiveAttack(2, 4)).toBe(true);
            expect(board.receiveAttack(2, 5)).toBe(true);
            expect(board.receiveAttack(2, 6)).toBe(false)
            expect(board.allSunk()).toBe(true)
        })
    })

})