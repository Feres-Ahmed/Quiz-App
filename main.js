let myD = document.querySelector(".container");
let myUl = document.querySelector("ul");
let myBtn = document.getElementById("btn");
let numQ = document.querySelector(".num-q");
let questions = [
    {
        question: "What is the capital of Egypt?" ,
        choices: ["Cairo","London","Paris"],
        correctAnswer:"Cairo",
    },

    {
        question: "What is 5 × 5?" ,
        choices: ["20","25","30"] ,
        correctAnswer:"25",
    },

    {
        question: "Which planet is known as the Red Planet?" ,
        choices: ["Earth","Mars","Venus"] ,
        correctAnswer:"Mars",
    },

    {
        question: "How many days are there in a week?" ,
        choices: ["5","6","7"] ,
        correctAnswer:"7"
    },

    {
        question: "What color is the sky on a clear day?" ,
        choices: ["Blue","Green","Red"] ,
        correctAnswer:"Blue",
    },

    {
        question: "Which animal is known as the King of the Jungle?" ,
        choices: ["Tiger","Lion","Elephant"] ,
        correctAnswer:"Lion",
    },

    {
        question: `What is the opposite of "hot" ?` ,
        choices: ["Warm","Cold","Dry"] ,
        correctAnswer:"Cold",
    },

    {
        question: "How many months are there in a year" ,
        choices: ["10","11","12"],
        correctAnswer:"12",
    },

    {
        question: "Which language is used for web pages?" ,
        choices: ["Html","Photoshop","Excel"] ,
        correctAnswer:"Html",
    },

    {
        question: "What is the first letter of the English alphabet?",
        choices:["A","B","C"],
        correctAnswer:"A",
    },
];

let score = 0;
let current = 0;
let answered = false;
let btnNext = document.createElement("button");
btnNext.className = 'btn btn-next';
let btnBack = document.createElement("button");
btnBack.className = 'btn btn-back';


myBtn.appendChild(btnNext);
myBtn.appendChild(btnBack);

btnNext.textContent = "Next Questio";
btnBack.textContent = "Previous Questio";


let showQuestions = function(){
    let q = questions[current];
    myUl.innerHTML = "";
    myD.textContent = q.question;

    numQ.textContent = `Questions ${current + 1} Of ${questions.length}`; 

    answered = false;

    if(current === 0){
            btnBack.style.display = "none";
        }

        else{
            btnBack.style.display = "inline-block";
        }
    
    for(let i = 0; i< q.choices.length; i++){
        let newLi = document.createElement("li");
        newLi.className = 'li';
        newLi.textContent = q.choices[i];
        myUl.appendChild(newLi);

        newLi.onclick = function(){
            if(answered === true){
                return;
            }
            answered = true;


            if(newLi.textContent === q.correctAnswer){
                score++;
            }
        };
    };

    btnNext.onclick = function(){ 
        
        if(current === questions.length - 1 ){
            myD.innerHTML = "";
            myUl.innerHTML = "";

            let result = document.createElement("div");
            result.className = 'result';
            result.textContent = `Result ${score}/${questions.length}`;

            myD.appendChild(result);
            return; 
        }

        current++;

        showQuestions()
    };

    btnBack.onclick = function(){

        if(current === 0){
            return;
        }

        current--;
        showQuestions()
    };
};



showQuestions();




