import CurrentPlayer from "./CurrentPlayer.js";
import Player from "./Player.js";


console.log("i am testing in main of js frontend")




let canv = document.getElementById("board");
/** @type {CanvasRenderingContext2D} */
let context = canv.getContext("2d");












let currPlr = new CurrentPlayer(400, 1200, 2, livaGame);
Player.isAniOn = false;
let gameId = 0;

let plrs = [];
let gameIds = [];

function genRandId() {
    let col = (Math.random() * 10) % 4;
    let id = "";
    switch (parseInt(col)) {
        case 0:
            id += "blue-";
            break;
        case 1:
            id += "green-";
            break;
        case 2:
            id += "red-";
            break;
        case 3:
            id += "yellow-";
            break;
    }

    let int = parseInt(Math.random() * 10);
    return (id + int);
}





// after we have initialised the curplr we are going to set assign some properties to the currplr variable
function managePlrs() {

    let singalOperator2 = new XMLHttpRequest();
    singalOperator2.open("POST", "http://localhost:1000/plrInfo");
    singalOperator2.responseType = "text";


    singalOperator2.send(JSON.stringify({

        id: gameId,

    }))


    plrs = [];
    singalOperator2.onload = (ev) => {
        let plrArr = (JSON.parse(singalOperator2.response));
        console.log(plrArr)
        for (let i = 0; i < plrArr.allPlrs.length; i++) {
            let sudoPlr = new Player(i * 600 + 100, 200, 2, livaGame);
            // plrs.push(sudoPlr);
            for (let j = 0; j < 6; j++) {
                sudoPlr.addCard(plrArr.allPlrs[i].cardsArr[j]);
                console.log(plrArr.allPlrs[i].cardsArr[j]);
            }
            plrs.push(sudoPlr);
            gameIds.push()
        }
    }
    console.log("after update ");
    console.log(plrs);


}


document.addEventListener("DOMContentLoaded", () => {


    let name = window.prompt("enter your name");

    let singalOperator = new XMLHttpRequest();
    singalOperator.open("POST", "http://localhost:1000/init");
    singalOperator.responseType = "text";


    singalOperator.send(JSON.stringify({
        name: name,
    }));

    managePlrs();

    singalOperator.onload = () => {
        console.log(singalOperator.response);
        currPlr.cardsArr = JSON.parse(singalOperator.response).cardsArr;
        currPlr.cardsNum = 6;
        currPlr.printCards();
        gameId = JSON.parse(singalOperator.response).id;
        console.log(currPlr.cardPosId)



        setInterval(() => {
            let singalOperator2 = new XMLHttpRequest();
            singalOperator2.open("POST", "http://localhost:1000/plrInfo");
            singalOperator2.responseType = "text";


            singalOperator2.send(JSON.stringify({

                id: gameId,

            }))


            singalOperator2.onload = (ev) => {
                // console.log(JSON.parse(singalOperator2.response));
                let data = JSON.parse(singalOperator2.response);
                console.log(data)

                let update = data.update;

                if (update) {
                    let updateType = update.type;
                    if (updateType == "removeCard") {
                        let updateId = update.id;
                        let cardId = update.cardId;
                        let index = update.index;
                        let changeGameId = update.gameId;

                        console.log(update);
                        console.log(changeGameId);

                        if (gameId != changeGameId) {
                            plrs[changeGameId - 1].removeCardTo(400, 400, index);
                        }

                    }
                    else if (updateType == "refreshCardSetup") {

                        managePlrs();

                    }

                    // this manage plrs is fucking bad 
                    // make a method to translate in the arrays of plrs and find if the 
                    // wait there is already a method in the manage plrs function that is donw by translating all the players sequentially in the response send by the user
                    // for (let k = 0; k < plrs.length; k++) {
                    //     if()
                    // }
                }


            }

            console.log("plrss is ");
            console.log(plrs);
            console.log("sending");

        }, 100)
    }


    console.log("current player set");







})














// this is just to handel the rendering in further updates some changes might be introduced
document.getElementById("board").addEventListener("mousemove", (event) => {
    let ctnX = 400;
    let num = currPlr.cardsNum;
    let cardW = 140;
    let deMagFac = 2;
    let val = ctnX + (0 - num / 2) * cardW / (1.3 * deMagFac)

    if (event.offsetX > currPlr.cardPosId[0][0]) {
        for (let j = 0; j < currPlr.cardsNum; j++) {
            if (event.offsetX < currPlr.cardPosId[j][0]) {
                livaGame();
                console.log(j);
                currPlr.liveCardId = j - 1;
                currPlr.printCards();
                break;
            }

        }
    }
})
document.getElementById("board").addEventListener("mousedown", (event) => {
    let ctnX = 400;
    let num = currPlr.cardsNum;
    let cardW = 140;
    let deMagFac = 2;
    let val = ctnX + (0 - num / 2) * cardW / (1.3 * deMagFac)
    console.log(val, ",", event.offsetX)
    if (event.offsetX > currPlr.cardPosId[0][0]) {
        for (let j = 0; j < currPlr.cardsNum; j++) {
            if (event.offsetX < currPlr.cardPosId[j][0]) {


                let xml = new XMLHttpRequest();
                xml.open("POST", "http://localhost:1000/removeCard")
                // here game id is nothing but the index of plr in the plrs array 
                xml.send(JSON.stringify({
                    id: gameId,
                    cardId: currPlr.cardsArr[j - 1],
                    index: (j - 1),
                    gameId: gameId,

                }))

                xml.onload = () => {
                    console.log(xml.response);
                }


                livaGame();
                console.log(j);
                currPlr.liveCardId = j - 1;
                currPlr.removeCardTo(400, 400, j - 1);
                // currPlr.printCards();

                // console.log("card id is : ")
                // console.log(plrs[0])
                // plrs[0].removeCardTo(800, 800, 0);
                // plrs[0].printCards();


                break;
            }

        }
    }
})






















function livaGame() {
    context.clearRect(0, 0, 800, 800);
    currPlr.printCards();
    for (let i = 0; i < plrs.length; i++) {
        plrs[i].printCards();
    }
}




