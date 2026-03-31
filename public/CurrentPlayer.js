import Player from "./Player.js";

let canv = document.getElementById("board");
/** @type {CanvasRenderingContext2D} */
let context = canv.getContext("2d");

// context.fillStyle = "green";
// context.rect(0,0,100,100);
// context.fill();

let num = 1;



function animateCardMotion(fromX, fromY, toX, toY, magFac, livaGame, id) {
    if (!Player.isAniOn) {

    }

    let dist = Math.sqrt((toX - fromX) * (toX - fromX) + (toY - fromY) * (toY - fromY));
    let unitVec = [(toX - fromX) / dist, (toY - fromY) / dist]
    let cardW = 140;
    let cardH = 200;
    let alpha = (0.5 + Math.random() * 2);
    if ((parseInt(Math.random() * 10)) % 2 == 0) {
        alpha = -alpha;
    }

    let i = 0;
    let t = 0;
    function incFacEqn() {
        function fun(a) {
            a = a - Math.sqrt(dist);
            return dist - a * a;
        }
        console.log(fun(t + 0.1) - fun(t));
        return (fun(t + 0.1) - fun(t));
    }

    return new Promise((res, rej) => {
        let animation = setInterval(() => {


            livaGame();

            context.fillStyle = `rgb(${(i / (num)) * 255},100,100)`;
            context.fillStyle = `rgb(${(i / (num)) * 255},100,100)`;
            // context.fillRect(i * dx / deMagFac + contX / deMagFac, 0 / deMagFac + contY / deMagFac, cardW / deMagFac, cardH / deMagFac);
            context.fillRect(unitVec[0] * i + fromX, unitVec[1] * i + fromY, cardW / magFac, cardH / magFac);
            context.fill();

            // context.drawImage(document.getElementById(id), unitVec[0] * i + fromX, unitVec[1] * i + fromY, cardW / magFac, cardH / magFac);
            context.translate(unitVec[0] * i + fromX + cardW / (magFac * 2), unitVec[1] * i + fromY + cardH / (magFac * 2));
            context.rotate(Math.PI * t / (alpha * dist));
            context.drawImage(document.getElementById(id), -cardW / (magFac * 2), -cardH / (magFac * 2), cardW / magFac, cardH / magFac);
            context.rotate(-(Math.PI * t / (alpha * dist)));
            // context.translate(-(unitVec[0] * i + fromX), -(unitVec[1] * i + fromY));
            context.translate(-(unitVec[0] * i + fromX + cardW / (magFac * 2)), -(unitVec[1] * i + fromY + cardH / (magFac * 2)));


            i += incFacEqn();
            t += 0.1;
            if (incFacEqn() <= 0) {
                console.log("clearing interval")
                clearInterval(animation);
                res(true);
            }
        }, 10);
    })


}

context.strokeStyle = "black";
// context.strokeRect(i * dx / deMagFac + contX / deMagFac, 0 / deMagFac + contY / deMagFac, cardW / deMagFac, cardH / deMagFac);
context.strokeRect(400, 400, 100, 100);
context.stroke();


function showCard(num, ctnX, ctnY, deMagFac, idArr, cardPosId, liveCard) {
    let contCardFac = 4;
    let cardW = 140;
    let cardH = 200;
    let contX = ctnX - contCardFac * num / 2;
    let contY = ctnY;
    let contW = 400 + contCardFac * num;
    let dx = cardW;
    for (let i = 0; i < num; i++) {
        cardPosId[i] = [ctnX + (i - num / 2) * cardW / (1.3 * deMagFac), contY];
    }
    for (let i = 0; i < num; i++) {
        // context.fillStyle = `rgb(${(Math.random() * 1000) % 255},${(Math.random() * 1000) % 255},${(Math.random() * 1000) % 255})`;
        // context.fillStyle = `rgb(${(i / (num)) * 255},100,100)`;
        // context.fillRect(i * dx / deMagFac + contX / deMagFac, 0 / deMagFac + contY / deMagFac, cardW / deMagFac, cardH / deMagFac);
        // context.fill();

        // console.log(ctnX + (0 - num/2) * cardW / (1.3*deMagFac)," from cplr")
        // console.log(idArr);
        // context.rotate(Math.PI * ((i - num / 2)) / (200 * num));
        if (i == liveCard) {
            context.drawImage(document.getElementById(idArr[i]), ctnX + (i - num / 2) * cardW / (1.3 * deMagFac), 0 / deMagFac + contY / deMagFac - 50 / deMagFac, cardW / deMagFac, cardH / deMagFac);
        }
        else {
            context.drawImage(document.getElementById(idArr[i]), ctnX + (i - num / 2) * cardW / (1.3 * deMagFac), 0 / deMagFac + contY / deMagFac, cardW / deMagFac, cardH / deMagFac);
        }
        cardPosId[i] = [ctnX + (i - num / 2) * cardW / (1.3 * deMagFac), contY];
        // console.log(cardPosId)
        // context.rotate(-(Math.PI * ((i - num / 2)) / (200 * num)));


        // context.strokeStyle = "black";
        // context.strokeRect(i * dx / deMagFac + contX / deMagFac, 0 / deMagFac + contY / deMagFac, cardW / deMagFac, cardH / deMagFac);
        // context.stroke();
    }

}









let isAniOn = false;

function livaGame() {
    // context.clearRect(0, 0, 800, 800);
    showCard(num, 300, 200, 2);
}









export default class CurrentPlayer {
    static isAniOn = false;
    constructor(containerX, containerY, magFac, livaGame) {
        this.contX = containerX;
        this.contY = containerY;
        this.magFac = magFac;
        this.cardsNum = 0;
        this.cardsArr = [];
        this.cardPosId = [];
        this.livaGame = livaGame;
        this.liveCardId = -1;
        this.myAniStatus = false;
    }

    addCard(id) {
        this.livaGame();
        this.cardsNum++;
        this.cardsArr.push(id);
    }
    // showCard()
    printCards() {
        showCard(this.cardsNum, this.contX, this.contY, 2, this.cardsArr, this.cardPosId, this.liveCardId);
    }
    removeCardTo(toX, toY, ind) {
        if (ind > this.cardsNum) {
            alert("not enough cards in plr");
        } else {
            if (Player.isAniOn == false) {

            }
            let id = this.cardsArr[ind];
            this.cardsNum--;
            console.log(this.cardsArr)
            this.cardsArr.splice(ind, 1);
            console.log(this.cardsArr)
            console.log((this.cardPosId[ind][0]))
            // contY / deMagFac - 50 / deMagFac
            return animateCardMotion((this.cardPosId[ind][0]), (this.contY) / this.magFac - 50 / this.magFac, toX, toY, this.magFac, this.livaGame, id);

        }
    }

}

// module.exports(animateCardMotion);