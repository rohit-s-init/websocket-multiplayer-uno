let express = require("express");




let app = express();
let port = 1000;
let plrs = [];
let totPlrs = 0;



app.use(express.static("C:\\Users\\irg\\server uno ver 1\\public"));
app.use(express.text());
// app.get("/",(req,res)=>{
//     res.send("<h1> this is a server <h1>");
// })





let plrUpdates = Array(100);
app.post("/plrInfo", (req, res) => {
    // console.log("got a request from the player");
    console.log(JSON.parse(req.body));

    // if( == undefined){

    // }

    res.send(JSON.stringify({
        allPlrs: plrs,
        update: plrUpdates[JSON.parse(req.body).id],
    }));

    plrUpdates[JSON.parse(req.body).id] = undefined;

})


function setPlrsForUpdate(obj) {

    for (let j = 0; j < plrs.length; j++) {
        plrUpdates[plrs[j].id] = obj;
    }

}
app.post("/init", (req, res) => {
    // console.log("got a request from the player");
    console.log("-----------sir_I_got_initialisation_request_from_plr-------------------------")
    console.log("request body is as follows")
    console.log((req.body));


    setPlrsForUpdate({
        type: "refreshCardSetup",
    })



    let sudoCardsArr = [];
    function genRandCardId() {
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
    for (let i = 0; i < 6; i++) {
        sudoCardsArr.push(genRandCardId());
    }
    let plr = {
        id: ++totPlrs,
        name: JSON.parse(req.body).name,
        cardsArr: sudoCardsArr,
        update: undefined,
    }
    plrs.push(plr);


    console.log(`assigning plr id : ${plr.id} `);
    console.log("plr cards arr is as follows");
    console.log(sudoCardsArr);
    console.log("sending...")


    res.send(JSON.stringify(plr));
    console.log("----------sent---------------------------")
})

app.post("/removeCard", (req, res) => {
    console.log("-------------------------------------------Sir_I_got_a_request_for_update-------------------------------")
    let data = JSON.parse(req.body);

    console.log("body of request is as follows")
    console.log(data)
    // setting other players for updates
    for (let j = 0; j < plrs.length; j++) {
        plrUpdates[plrs[j].id] = {
            type: "removeCard",
            id: data.id,
            cardId: data.cardId,
            index: data.index,
            gameId: data.gameId,

        }
    }
    // console.log(plrs)

    res.send(JSON.stringify({
        message: "data recieved at server sending others for update",
    }));
})











app.listen(port, () => {
    console.log("http://localhost:1000/");
})











