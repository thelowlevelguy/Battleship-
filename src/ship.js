export class Ship{
    constructor(len){
        this.shipLen = len;
        this.numHits = 0;
    }

    get sunk() {
       return this.isSunk()
    }

    hit(){
        this.numHits += 1;
    }

    isSunk(){
        return this.numHits >= this.shipLen;
    }
}