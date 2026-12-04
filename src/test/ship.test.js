import { Ship } from "../ship"

test("Ship", () => {
    const ship = new Ship(3)
    ship.hit();
    ship.hit();

    expect(ship.isSunk()).toBe(false);

    ship.hit();
    expect(ship.isSunk()).toBe(true);
})