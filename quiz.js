const Qs =[
  {
    Q:"What is the main difference between fake news and online scams?",
    Opt:["Fake news only appears on social media",
         "Online scams are always easy to spot", 
         "Fake news spreads misleading information, while scams trick people into revealing details or losing money",
         "Fake news asks for passwords, while scams share shocking headlines", 
         "There is no difference between them", ],
    Ans:3
  },
  {
    Q:"Which of the following is an example of an 'Urgent Warning' red flag?",
    Opt:["Congratulations! You've won $1,000!", 
         "Act NOW or your account will be deleted!",
         "A sensational story without reliable evidence",
         "A message asking for your birthday",
         "A link from a verified news website"],
    Ans:2
  },
  {
    Q:"What should you do BEFORE clicking or sharing a surprising story or offer online?",
    Opt:["Forward it to friends to ask if it is real",
         "Enter your password to check the source",
         "Act immediately before the offer expires",
         "Check the source, verify the facts, and look for warning signs",
         "Ignore the source if the headline is exciting"],
    Ans:4
  },
  {
    Q:"According to the 'Golden Rules for Stronger Passwords,' what should you avoid using?",
    Opt:["Unpredictable combinations of letters and numbers",
         "Several unrelated words",
         "Birthdays, names, or easily guessed information",
         "Different passwords for different accounts",
         "Symbols mixed with letters"],
    Ans:3
  },
  {
    Q:"Why is the rule 'One Account, One Password!'important?",
    Opt:["It makes your passwords easier to guess",
         "It prevents one stolen password from exposing multiple accounts",
         "It lets you use your birthday on social media",
         "It removes the need for any other security measures",
         "It guarantees you will never see fake news"],
    Ans:2
  },
];

const qBox = document.getElementById("qBox");
const qText = document.getElementById("qText");
const rBox = document.getElementById("rBox");
const progressText = document.getElementById("progress");
const scoreText = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");
const optContainer = document.getElementById("opt-container");

let currentQId = 0;
let score = 0;

function DisplayQ(){
  const currentQ = Qs[currentQId];
  progressText.textContent = `Question ${currentQId + 1} of ${Qs.length}`;
  qText.textContent = currentQ.Q;

  optContainer.innerHTML = "";

  for (let i = 0 ; i < currentQ.Opt.length ; i++){
    const button = document.createElement("button");
    button.textContent=currentQ.Opt[i];

    button.addEventListener("click" , function(){
      checkAns(i);
    });
    optContainer.appendChild(button);
  }
}

function checkAns(selectedID){
  if (selectedID + 1 === Qs[currentQId].Ans){
    score++;
  }
  currentQId++;
  if(currentQId<Qs.length){
    DisplayQ();
  }else{
    DisplayR();
  }
}  

function DisplayR(){
  qBox.classList.add("hidden");
  rBox.classList.remove("hidden");

  const marks=(score/Qs.length)*100;
  scoreText.textContent=`${score} out of ${Qs.length} correct.   [ ${marks}% ].`;
}

restartBtn.addEventListener("click", function(){
  currentQId=0;
  score=0;
  rBox.classList.add("hidden");
  qBox.classList.remove("hidden");
  DisplayQ();
});

DisplayQ();


















