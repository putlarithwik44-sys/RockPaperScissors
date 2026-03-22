let score = JSON.parse( localStorage.getItem('score'))|| {
         wines:0,
         losses:0,
         ties:0
      }; 

     /* if (!score) {
        score = {
         wines:0,
         losses:0,
         ties:0
      }
      }*/
      
      updateScore();

      let isautoplay = false;
      let intervalID;

      function autoPlay() {
        if(!isautoplay){

          //storing the setInterval value know as id vlaue into intervalID

          intervalID = setInterval(() => {
          const pick = computerPickGame();
          playerPick(pick);
        }, 1000);
        
        isautoplay = true;

        } else {

          // clearing the setInterval

          clearInterval(intervalID);
          isautoplay = false;

        }
       
      }

      document.querySelector('.js-rock-button')
                .addEventListener('click', () => {
                  playerPick('Rock');
                });
       
      document.querySelector('.js-paper-button')
                .addEventListener('click', () => {
                  playerPick('Paper');
                });

      document.querySelector('.js-scissors-button')
                .addEventListener('click', () => {
                  playerPick('Scissors');
                });     
             
      document.querySelector('.js-auto-play-button')
                .addEventListener('click', () => {
                  autoPlay();
                });              


      document.body.addEventListener('keydown', (event)=> {
        if(event.key === 'r') {
          playerPick('Rock');
        } else if (event.key === 'p') {
          playerPick('Paper');
        } else if (event.key === 's') {
          playerPick('Scissors');
        } else if (event.key === 'Shift') {
            score.wines=0;
            score.losses=0;
            score.ties=0;
            localStorage.removeItem('score');
            updateScore();
        } else if (event.key === 'a') {
          autoPlay();
        }
      });          

      function playerPick(pick){

         let computerPick=computerPickGame();

          let result = '';

          if(pick === 'Rock'){
              if (computerPick === 'Rock') {
              result = 'Tie..';
            }
            if (computerPick === 'Paper') {
              result = 'You lose..';
            }
            if (computerPick === 'Scissors') {
              result =  'You win!!..';
            }
          }


          if( pick ==='Paper'){
            if (computerPick === 'Rock') {
              result = 'You win!!..';
            }
            if (computerPick === 'Paper') {
              result =  'Tie..';
            }
            if (computerPick === 'Scissors') {
              result = 'You lose..';
            }

          }


          if( pick === 'Scissors'){
            if (computerPick === 'Rock') {
              result = 'You lose..';
            }
            if (computerPick === 'Paper') {
              result = 'You win!!..';
            }
            if (computerPick === 'Scissors') {
              result = 'Tie..';
            }
  }
 
  // recording the score
            if (result === 'Tie..') {
            score.ties ++;

            }
            if (result === 'You win!!..') {
              score.wines ++;

            }
            if (result === 'You lose..') {
              score.losses ++;

            }

            document.querySelector('.js-resultElement').innerHTML =` you ${result}`;
            document.querySelector('.js-moves').innerHTML = ` you <img class="moves-icon" src="images-game/${pick}-emoji.png">&#183;<img class="moves-icon" src="images-game/${computerPick}-emoji.png">
       Computer `;
            updateScore();

  // storing the score in local storage
            localStorage.setItem('score', JSON.stringify(score));

      }


      function updateScore(){
        document.querySelector('.js-updateScore')
          .innerHTML = `
          wines: ${score.wines} losses: ${score.losses} ties: ${score.ties}`;
      }


      function computerPickGame() {
            const randomVareable = Math.random();
        let computerPick = '';
        if(randomVareable>=0 && randomVareable<1/3){
          computerPick=`Rock`;
        }
        else if(randomVareable>=1/3 && randomVareable<2/3){
          computerPick=`Paper`;
        }
        else if(randomVareable>=2/3 && randomVareable<1){
          computerPick=`Scissors`;
        }
        return computerPick;
      }