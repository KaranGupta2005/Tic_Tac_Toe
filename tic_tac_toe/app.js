let toggle=document.querySelector('.toggle');
let body=document.querySelector('body');
let light=true;

toggle.addEventListener("click",()=>{
    if(light){
        body.classList.add("light-mode");
    }
    else{
        body.classList.remove("light-mode");
    }
    light=!light;
});

let initCard=document.querySelector(".overlay");
let player='X';

document.querySelector("#X").addEventListener('click',()=>{
    player='X';
    initCard.style.display='none';
})
document.querySelector('#O').addEventListener('click',()=>{
    player='O';
    initCard.style.display='none';
})

let btns = document.querySelectorAll(".box");
let reset = document.querySelector(".btn");
let replay=document.querySelector(".res");
let count = 0;


const patterns = [
    [0, 1, 2], [0, 3, 6], [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8], [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

function restart(){
    btns.forEach(btn => {
        btn.innerHTML = "";
        btn.disabled = false;
        btn.classList.remove("text");
    });
    count = 0;
}


function winner(){
    let card=document.querySelector(".winner");
    let h1=document.querySelector(".announe h1");

    card.style.display="flex";
    h1.innerHTML=`Player ${player} wins`;
    
    replay.addEventListener('click',()=>{
        card.style.display="none";
        restart();
    })
}

function draw(){
    let card=document.querySelector(".winner");
    let h1=document.querySelector(".announe h1");

    card.style.display="flex";
    h1.innerHTML="Draw";
    
    replay.addEventListener('click',()=>{
        card.style.display="none";
        restart();
    })
}

function checkWinner() {
    for (let pat of patterns) {
        let p1 = btns[pat[0]].innerText;
        let p2 = btns[pat[1]].innerText;
        let p3 = btns[pat[2]].innerText;

        if (p1 !== "" && p1 === p2 && p2 === p3) {
            winner();
            disableAll();
            return;
        }
    }

    if (count === 9) {
        draw();
    }
}

function disableAll() {
    btns.forEach(btn => btn.disabled = true);
}

btns.forEach((btn) => {
    btn.addEventListener("click", () => {
        btn.innerHTML = player;
        btn.classList.add("text");
        btn.disabled = true;
        count++;

        checkWinner();

        
        player = (player === 'X') ? 'O' : 'X';
    });
});


reset.addEventListener("click", () => {
    restart();
});
    


