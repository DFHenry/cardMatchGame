window.onload = function()
{
    let deckSize = 31;

    let deck = [];

    let randomValues = [0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,14,14,15,15];
    let altStrings = ["Spade", "Heart", "Diamond", "Club",
                      "Omega", "Music Notes", "Triangle", "Psi",
                      "Dollar", "Hashtag", "Sun", "Smile",
                      "Yen", "Percent", "Swirl", "Not Equal"
                     ];

    let emptyCard = 1;
    let cardOne;
    let cardTwo;

    let attempts = 0;
    let score = 0;

    let mainCon = this.document.getElementById("mainCon");
    let playButton = this.document.getElementById("playButton");

    let scoreMsg = document.getElementById("score");
    let attemptMsg = document.getElementById("attempts");

    let winCondition = (deckSize + 1) / 2;
    let winBanner = document.getElementById("win");

    let star1Array = [];
    let star2Array = [];
    let star3Array = [];
    let star4Array = [];
    let star5Array = [];

    for (i = 0; i <= deckSize; i++)
    {
        var card = {name: " ", inner: " ", front: " " , back: " ", position: 0, value: 0, state: " "};
        var randomIndex;
        var assignValue;

        card.name = document.getElementById("card"+i);
        card.inner = document.getElementById("cardInner"+i);
        card.front = document.getElementById("cardFront"+i);
        card.back = document.getElementById("cardBack"+i);
        card.position = i;

        //shuffle cards
        randomIndex = Math.floor(Math.random() * (randomValues.length - 1));
        //console.log("random Index Selected: " + randomIndex);

        assignValue = randomValues[randomIndex];
        card.value = assignValue;
        card.front.innerHTML = "<img src=\"./img/cardImage" + card.value + ".png\" alt=\"" + altStrings[card.value] +  "\">";

        card.state = "faceDown";

        randomValues.splice(randomIndex, 1);

        deck.push(card);
    }

    star1Array = document.getElementsByClassName("starImg1");
    star2Array = document.getElementsByClassName("starImg2");
    star3Array = document.getElementsByClassName("starImg3");
    star4Array = document.getElementsByClassName("starImg4");
    star5Array = document.getElementsByClassName("starImg5");

    playButton.onclick = StartGame;

    for(let i = 0; i < deck.length; i++)
    {
        deck[i].name.addEventListener ("click", function() {Flip(deck[i].position, deck[i].state)});
    }

    function StartGame()
    {
        playButton.style.animationPlayState = "running";
        mainCon.style.animationPlayState = "running";
        scoreMsg.style.animationPlayState = "running";
        attemptMsg.style.animationPlayState = "running";

        for(i = 0; i <= deckSize; i++)
        {
            console.log(i);
            deck[i].inner.style.animationPlayState = "running";
        }
    }

    function Flip (deckNum, selectedState)
    {
        if(selectedState == "faceDown")
        {
            deck[deckNum].front.style.animationPlayState = "running";
            deck[deckNum].back.style.animationPlayState = "running";

            if(emptyCard == 1)
            {
                cardOne = deckNum;
                console.log("card one is: " + cardOne);
                emptyCard += 1;
                setTimeout(AnimationDelay, 700);
            }
            else
            {
                cardTwo = deckNum;
                console.log("card two is: " + cardTwo);
                setTimeout(CheckCards, 750);
            }

            deck[deckNum].state = "faceUp";
        }
        else if(selectedState == "faceUp")
        {
            console.log("Card Already Selected");
        }
    }

    function AnimationDelay()
    {
        if(deck[cardOne] != undefined)
        {
            console.log("pausing animation on card one");
            deck[cardOne].front.style.animationPlayState = "paused";
            deck[cardOne].back.style.animationPlayState = "paused";
        }

        if(deck[cardTwo] != undefined)
        {
            console.log("pausing animation on card two");
            deck[cardTwo].front.style.animationPlayState = "paused";
            deck[cardTwo].back.style.animationPlayState = "paused";
        }
    }

    function ResetMismatch()
    {
        deck[cardOne].front.style.animationPlayState = "paused";
        deck[cardOne].back.style.animationPlayState = "paused";

        deck[cardTwo].front.style.animationPlayState = "paused";
        deck[cardTwo].back.style.animationPlayState = "paused";

        
        attempts += 1;
        attemptMsg.innerHTML = "Attempts: " + attempts;
        cardOne = undefined;
        cardTwo = undefined;
        emptyCard = 1;
    }

    function CheckCards()
    {
        if(deck[cardOne].value == deck[cardTwo].value)
        {
            console.log("match");
            deck[cardOne].front.innerHTML = "<img src=\"./img/cardCorrect.png\" alt=\"Correct\">";
            deck[cardTwo].front.innerHTML = "<img src=\"./img/cardCorrect.png\" alt=\"Correct\">";

            deck[cardOne].front.style.animationPlayState = "paused";
            deck[cardOne].back.style.animationPlayState = "paused";

            deck[cardTwo].front.style.animationPlayState = "paused";
            deck[cardTwo].back.style.animationPlayState = "paused";
            score += 1;
            attempts += 1;

            scoreMsg.innerHTML = "Score: " + score;
            attemptMsg.innerHTML = "Attempts: " + attempts;
            cardOne = " ";
            cardTwo = " ";
            emptyCard = 1;

            if(score == winCondition)
            {
                console.log("Winner!");

                for(i = 0; i <= star1Array.length - 1; i++)
                {
                    star1Array[i].style.display = "block";
                    star1Array[i].style.animationPlayState = "running";
                }

                for(i = 0; i <= star2Array.length - 1; i++)
                {
                    star2Array[i].style.display = "block";
                    star2Array[i].style.animationPlayState = "running";
                }

                for(i = 0; i <= star3Array.length - 1; i++)
                {
                    star3Array[i].style.display = "block";
                    star3Array[i].style.animationPlayState = "running";
                }

                for(i = 0; i <= star4Array.length - 1; i++)
                {
                    star4Array[i].style.display = "block";
                    star4Array[i].style.animationPlayState = "running";
                }

                for(i = 0; i <= star5Array.length - 1; i++)
                {
                    star5Array[i].style.display = "block";
                    star5Array[i].style.animationPlayState = "running";
                }

                winBanner.style.animationPlayState = "running";

            }

        }
        else
        {
            console.log("no match");

            deck[cardOne].front.style.animationPlayState = "running";
            //deck[cardOne].front.style.animationDirection = "reverse";
            deck[cardOne].back.style.animationPlayState = "running";
            //deck[cardOne].back.style.animationDirection = "reverse";
            deck[cardOne].state = "faceDown";

            deck[cardTwo].front.style.animationPlayState = "running";
            //deck[cardTwo].front.style.animationDirection = "reverse";
            deck[cardTwo].back.style.animationPlayState = "running";
            //deck[cardTwo].back.style.animationDirection = "reverse";
            deck[cardTwo].state = "faceDown";

            setTimeout(ResetMismatch, 750);
        }
    }
}


