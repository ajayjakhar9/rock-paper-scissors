let userscore = 0;
let ajayscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userscorepara = document.querySelector("#user");
const ajayscorepara = document.querySelector("#ajay");

const gencompchoice = () => {

    const option = ["rock", "paper", "scissor"];

    const randindx = Math.floor(Math.random() * 3);

    return option[randindx];
};

const showwinner = (userwin, userchoice, compchoice) => {

    if (userwin) {

        userscore++;
        userscorepara.innerText = userscore;

        msg.innerText =
            `User chose ${userchoice} and Ajay chose ${compchoice}. User wins`;

    } 
    else {

        ajayscore++;
        ajayscorepara.innerText = ajayscore;

        msg.innerText =
            `User chose ${userchoice} and Ajay chose ${compchoice}. User loses`;
    }
};

const playgame = (userchoice) => {

    const compchoice = gencompchoice();

    console.log("user choice =", userchoice);
    console.log("computer choice =", compchoice);

    if (userchoice === compchoice) {

        msg.innerText =
            `Both chose ${userchoice}. Game Draw`;
    }

    else {

        let userwin = true;

        if (userchoice === "rock") {

            userwin = compchoice === "paper" ? false : true;
        }

        else if (userchoice === "paper") {

            userwin = compchoice === "scissor" ? false : true;
        }

        else {

            userwin = compchoice === "rock" ? false : true;
        }

        showwinner(userwin, userchoice, compchoice);
    }
};

choices.forEach((choice) => {

    choice.addEventListener("click", () => {

        const userchoice = choice.getAttribute("id");

        console.log("choice was clicked");

        playgame(userchoice);
    });
});