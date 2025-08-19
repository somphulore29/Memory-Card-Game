const container = document.querySelector(".container"),
 startGameContainer = document.querySelector(".startGame"),
 startGameCards = document.querySelectorAll(".card"),
 startGame = document.querySelector(".startGame button"),
 playground = document.querySelector(".playground"),
 faRepeat = document.querySelector(".fa-repeat");
let mssg = document.querySelector(".mssg");
let heading = document.querySelector(".heading");

let levels=2, 
    columns=2, 
    rows=2, 
    matched=0,
    cardOne, 
    cardTwo, 
    IsPreventClick = true;

    startGameCards.forEach((element) => {
        element.addEventListener("click", (e) => {
            startGameCards.forEach((el) => {
                el.classList.remove("active");
            });
            e.target.parentElement.classList.add("active");
            levels = e.target.parentElement.getAttribute("level");
            columns = e.target.parentElement.getAttribute("column");
            rows = e.target.parentElement.getAttribute("row");
        });
    });

    startGame.addEventListener("click", (e) => {
        startGameContainer.style.display = "none";
        playground.style.display = "grid";

        playground.style.gridTemplateColumns=`repeat(${columns}, 100px)`;
        playground.style.gridTemplateRows=`repeat(${rows}, 100px)`;
        createCards();
        
    });
    
    //Cards Array
    function createCards() {
        const cardArr = [
            "house",
            "bomb",
            "truck",
            "camera",
            "bell",
            "poo",
            "gift",
            "egg",
            "dragon",
            "car-side",
            "person-biking",
            "jet-fighter-up",
        ];
        shuffleArray(cardArr);
        shuffleCards([...cardArr.slice(0, levels), ...cardArr.slice(0, levels)]);
    };
    
    //how the array of cards will shuffle
    const shuffleArray = (array) => {
        for (let i = array.length -1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i+1));
            const temp = array[i];
            array[i] = array[j];
            array[j] = temp;
        };
    };
    
    //shuffle 
    function shuffleCards(cards) {
        playground.innerHTML="";
        shuffleArray(cards);

        for (let i = 0; i < cards.length; i++) {
            playground.innerHTML+=`
            <div class = "card" onClick = 'flipCard(this)'>
                <div class="front"><i class="fa-solid fa-question"></i></div>
                <div class="back"><i class="fa-solid fa-${cards[i]}"></i></div>
            </div>
            `;
        };

        faRepeat.style.display = "block";
    };
    
    //cardflip
    function flipCard(card) {
        if(cardOne != card && IsPreventClick) {
            card.classList.add("flip");
            //if card one is not equal to cars than flip
            if(!cardOne) {
                cardOne = card;
                return;
            
            }
            cardTwo = card;
            IsPreventClick = false;

            let cardOneVal = cardOne.querySelector(".back").innerHTML,
                cardTwoVal = cardTwo.querySelector(".back").innerHTML;
               matchCards(cardOneVal, cardTwoVal);
            };
    };
    
    //match the cards
    function matchCards(cardOneVal, cardTwoVal) {
        if(cardOneVal == cardTwoVal) {
        
        matched++;
        if (matched == levels) {
            mssg.innerText = `Congratulations! You Won...`;
            heading.style.display = "none";
            container.style.display = "none";
            //if both cards matched values 
        };
        

        cardOne.classList.add("match");
        cardTwo.classList.add("match");
       
        cardOne.removeAttribute("onClick");
        cardTwo.removeAttribute("onClick");

        (cardOne = ""), (cardTwo = "");
        IsPreventClick = true;
        return;
        
      };
        setTimeout(()=>{
        cardOne.classList.add("shake");
        cardTwo.classList.add("shake");
        }, 500);

        setTimeout(()=>{
        cardOne.classList.remove("shake", "flip");
        cardTwo.classList.remove("shake", "flip");
        (cardOne = ""), (cardTwo = "");
        IsPreventClick = true;
        }, 1200);
    };

    faRepeat.addEventListener("click", () => {
        container.style.display = "grid";
        startGameContainer.style.display = "grid";
        playground.style.display = "none";
        faRepeat.style.display = "none";
        //we have to reset some values as follows
        matched=0, 
        cardOne = "", 
        cardTwo = "", 
        IsPreventClick=true;
        mssg.innerText = "";
    });