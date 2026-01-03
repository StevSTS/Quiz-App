
async function getCategories() {
    const res = await fetch('https://opentdb.com/api_category.php');
    const data = await res.json();
    return data.trivia_categories
}

// https://opentdb.com/api.php?amount=10

// https://opentdb.com/api_category.php

// https://opentdb.com/api_count.php?category=CATEGORY_ID_HERE

// https://opentdb.com/api.php?amount=10&category=9&difficulty=medium&type=multiple






// /////////////////
const quizQuestionNum = document.querySelector('.quiz-question-num-parent');

let backAttempts = Number(JSON.parse(localStorage.getItem('state'))?.backAttempts ?? 3 );



window.addEventListener('DOMContentLoaded', () => {
    const quizStarted = JSON.parse(localStorage.getItem('state'))?.quizStarted;
    if(quizStarted === 'true') {
        const savedData = JSON.parse(localStorage.getItem('state')).data;
        if(savedData) {
            allQues = savedData;
            questionsSelect.style.display = 'none';
            questionsSelect.classList.add('disappear');
            selectedQues.classList.remove('hide');
            baQs.innerHTML = `Back (${backAttempts})`
            showData()
        }
    }
})





// /////////////////

let currentCategoryId = 9;
let currentDifficulty = 'easy';

export async function displayCategories() {
    const container = document.getElementById('category-container');

    const categories = await getCategories();

    categories.forEach((category) => {
        // console.log(category)
        const btn = document.createElement('button');

        btn.innerHTML = category.name;
        btn.dataset.id = category.id
        
        btn.addEventListener('click', (e) => {
            currentCategoryId = e.target.dataset.id;
            container.querySelectorAll('button').forEach(button => {
                button.classList.remove('active');
            })

            btn.classList.add('active')
            // console.log(currentCategoryId)
            // console.log(container)
        })


        container.appendChild(btn);
        
    })
    
    container.querySelectorAll('button')[0].classList.add('active');

}


// await displayCategories();


const selOptions = document.getElementById('selOptions');
const op = document.querySelector('.op');

op.innerHTML = 'easy'
selOptions.addEventListener('change', (e) => {
    currentDifficulty = e.target.value;
    op.innerHTML = e.target.value;
})





// console.log(op.innerHTML, currentCategoryId)


const nextBtnquesPage = document.querySelector('.nextBtnquesPage');

let allQues = [];
const selectedQues = document.querySelector('.selectedQues');
// selectedQues.classList.add('hide')
const questionsSelect = document.querySelector('.questionsSelect');
// if(localStorage.getItem('quizStarted') === 'true') {
//     selectedQues.classList.remove('hide');
//     questionsSelect.style.display = 'none'
//     questionsSelect.classList.add('disappear')
// }


nextBtnquesPage.addEventListener('click', async () => {
    nextBtnquesPage.disabled = true;
    nextBtnquesPage.innerHTML = 'Loading...'
    
    try{
        const data = await getQues()
        allQues = [...data.results]
        // console.log('data::', data.results)
        // console.log('allQues::', allQues)
        // localStorage.setItem('index', Number(0))
        // localStorage.setItem('quizStarted', 'true')
        // localStorage.setItem('data', JSON.stringify(data.results))
        startTimer()
        // localStorage.setItem('backAttempts', backAttempts);
        // backAttempts = 3;
        const stateLoc = {
            quizStarted: 'true',
            index: Number(0),
            data: data.results,
            backAttempts: 3,
        }

        localStorage.setItem('state', JSON.stringify(stateLoc));

        showData()


        
    }catch(err) {
        console.error('Error loading quiz:', err);
    }finally{
        nextBtnquesPage.disabled = false;
        nextBtnquesPage.innerHTML = 'Start Quiz'
        
        questionsSelect.classList.add('disappear')
        setTimeout(() => {
            questionsSelect.style.display = 'none'
            selectedQues.classList.remove('hide');
        }, 400)
    }

})

export async function getQues() {
    const res = await fetch(`https://opentdb.com/api.php?amount=10&category=${currentCategoryId}&difficulty=${currentDifficulty}&type=multiple`)
    const data = await res.json();

    return data
}



const answerPara = document.querySelectorAll('.answerPara');
const theQuestion = document.getElementById('theQuestion');
const nxtQs = document.querySelector('.nxtQs');
const baQs = document.querySelector('.baQs');
const QuestionNum = document.querySelector('.QuestionNum');


// console.log('tryyaa', JSON.parse(localStorage.getItem('state')).index)

let user = {
    currentQuestionIndex: localStorage.getItem('state') ? Number(JSON.parse(localStorage.getItem('state')).index) : 0,
    answers: JSON.parse(localStorage.getItem('state'))?.answers ?? [],
    answerdQuestions: JSON.parse(localStorage.getItem('state'))?.answerdQuestions ?? [],
    score: 0,
}

const answerParentJS = document.querySelectorAll('.answerParentJS')






function showData() {
    let nxt = Number(JSON.parse(localStorage.getItem('state')).index);
    // let nxt = Number(localStorage.getItem('index')) || 0;
    allQues.forEach(ques => {
        const correct = ques.correct_answer
        
        const shuffled = [...ques.incorrect_answers, correct].sort(() => Math.random() - 0.5)
        ques.allAnswers = shuffled

        // localStorage.setItem('answers', []);
        // nxtQs.disabled = true

    })

    answerParentJS.forEach(btn => {
        btn.addEventListener('click', () => {
            const selectedAnswer = btn.querySelector('.answerPara').innerHTML;
            user.answers[nxt] = selectedAnswer;

            // localStorage.setItem('answers', JSON.stringify(user.answers))

            let state = JSON.parse(localStorage.getItem('state'));
            state.answers = user.answers;
            state.answerdQuestions = user.answerdQuestions;
            localStorage.setItem('state', JSON.stringify(state));

            answerParentJS.forEach(btn => btn.classList.remove('active'));
            btn.classList.add('active')
            // console.log(user)
            nxtQs.disabled = false
            // console.log('user', user.answers)
            // console.log('local', localStorage.getItem('answers'))
        })
    })
    
    ///////////// 

        quizQuestionNum.innerHTML = '';
        allQues.forEach((ques, indx) => {
            let paragraph = document.createElement('p');
            paragraph.classList.add('quiz-question-num')
            // console.log('indx', indx)
            paragraph.innerHTML = `Quiz Question ${indx + 1}`
            quizQuestionNum.appendChild(paragraph)
        })



    // ////////

    function displayQuestion() {
        QuestionNum.innerHTML = `Question ${nxt + 1}`
        theQuestion.innerHTML = allQues[nxt]?.question

        baQs.innerHTML = `Back (${backAttempts})`;
        baQs.disabled = (nxt === 0 || backAttempts === 0)

        answerPara.forEach((para, index) => {
            para.innerHTML = allQues[nxt]?.allAnswers[index];
        })

        answerParentJS.forEach(btn => btn.classList.remove('active'));
        if(user.answers[nxt]){
            answerParentJS.forEach(btn => {
                if(btn.querySelector('.answerPara').innerHTML === user.answers[nxt]){
                    btn.classList.add('active')
                }
            })
            const activeButton = document.querySelector('.answerParentJS.active');
            if(user.answers[nxt] === allQues[nxt].correct_answer) {
                // console.log(user.answers[nxt] === allQues[nxt].correct_answer)
                activeButton?.classList.add('flash-green')
            }else{
                activeButton?.classList.add('flash-red')
            }

            nxtQs.disabled = false;
        }else {
            nxtQs.disabled = true;
        }

        // baQs.disabled = (nxt === 0);

        nxtQs.innerHTML = (nxt + 1 === allQues.length) ? 'Finish' : 'Next';
     
        


        

        const allParag = quizQuestionNum.querySelectorAll('.quiz-question-num')
        allParag.forEach(parag => {
            parag.classList.remove('act')
        })
        for(let i = 0; i < nxt ; i++) {
            allParag[i].classList.add('completed');
            // parag.classList.add('act')
        }
        for(let i = (nxt + 1) ; i < allParag.length ; i++) {
            allParag[i].classList.add('opa')
        }
        if(allParag[nxt].classList.contains('opa')) {
            allParag[nxt].classList.remove('opa');
        }
        
        allParag[nxt].classList.add('act')
    }
    displayQuestion()
    // baQs.disabled = true
    
    nxtQs.addEventListener('click', () => {
        console.log(nxt)
        if(nxt === 9) {
            
            answerParentJS.forEach(btn => {
                btn.classList.remove('flash-green')
                btn.classList.remove('flash-red')
            })
            displayQuestion()
            setTimeout(() => {
                return getScore();
            }, 600)
        }
        if(nxt < allQues.length - 1) {
            const activeButton = document.querySelector('.answerParentJS.active');
            nxtQs.disabled = true;
            answerParentJS.forEach(btn => {
                btn.classList.remove('flash-green')
                btn.classList.remove('flash-red')
            })
            
            // تحقق لو السؤال ده اتجاوب عليه قبل كده (قبل ما نضيفه دلوقتي)
            const wasAlreadyAnswered = user.answerdQuestions.includes(nxt);

            if(!wasAlreadyAnswered) {
                // أول مرة نجاوب على السؤال ده
                if(user.answers[nxt] === allQues[nxt].correct_answer) {
                    // console.log('Correct')
                    activeButton?.classList.add('flash-green')
                }else{
                    // console.log('Incorrect')
                    activeButton?.classList.add('flash-red')
                }

                setTimeout(() => {
                    // دلوقتي ضيف السؤال بعد الـ animation
                    user.answerdQuestions.push(nxt);
                    
                    nxt++;
                    let state = JSON.parse(localStorage.getItem('state'));
                    state.index = nxt;
                    state.answerdQuestions = user.answerdQuestions;
                    localStorage.setItem('state', JSON.stringify(state))
                    answerParentJS.forEach(btn => {
                        btn.classList.remove('flash-green')
                        btn.classList.remove('flash-red')
                    })
                    displayQuestion()
                }, 600)
            } else {
                // السؤال اتجاوب عليه قبل كده، روح على طول
                nxt++;
                let state = JSON.parse(localStorage.getItem('state'));
                state.index = nxt;
                localStorage.setItem('state', JSON.stringify(state))
                displayQuestion()
            }
        }
    })


    baQs.addEventListener('click', () => {
        if(nxt > 0 && backAttempts > 0) {
            answerParentJS.forEach(btn => {
                btn.classList.remove('flash-green')
                btn.classList.remove('flash-red')
            })
            backAttempts--;
            nxt--;

            // localStorage.setItem('backAttempts', backAttempts);
            let state = JSON.parse(localStorage.getItem('state'));
            state.index = nxt
            state.backAttempts = backAttempts
            localStorage.setItem('state', JSON.stringify(state))

            // localStorage.setItem('index', nxt);

            

            // localStorage.setItem
            displayQuestion();
        }
    })

    
}


const quesCompleted = document.querySelector('.quesCompleted')
// const quizQuestionList = document.querySelector('.quiz-question-list')

quesCompleted.addEventListener('click', () => {
    quesCompleted.classList.toggle('addH')
})




const endQuiz = document.querySelector('.endQuiz');


endQuiz.addEventListener('click', () => {

    if(confirm('Are you sure?')){
        clear()
    }
})

function clear() {
    questionsSelect.style.display = 'block';
        questionsSelect.classList.remove('disappear');
        selectedQues.classList.add('hide');
        
        // امسح الـ quiz question numbers
        quizQuestionNum.innerHTML = '';
        
        // شيل الـ active من كل الـ answers
        answerParentJS.forEach(btn => {
            btn.classList.remove('active');
            btn.classList.remove('flash-green');
            btn.classList.remove('flash-red');
        });
        
        // رجّع الـ category للأولانية
        const categoryContainer = document.getElementById('category-container');
        categoryContainer.querySelectorAll('button').forEach(btn => {
            btn.classList.remove('active');
        });
        categoryContainer.querySelectorAll('button')[0]?.classList.add('active');
        currentCategoryId = 9; // أول category ID
        
        // رجّع الـ difficulty لـ easy
        selOptions.value = 'easy';
        op.innerHTML = 'easy';
        currentDifficulty = 'easy';
        
        // رجّع الـ button text
        nextBtnquesPage.innerHTML = 'Start Quiz';
        nextBtnquesPage.disabled = false;
    
    
        let state = JSON.parse(localStorage.getItem('state'));
        state = {
            quizStarted: 'false',
            index: Number(0),
            answers: [],
            answerdQuestions: [],
            data: [],
            backAttempts: 3,
        }
    
        backAttempts = 3;
    
        user = {
            currentQuestionIndex: 0,
            answers: [],
            answerdQuestions: [],
            score: 0,
        }
        allQues = [];
    
        localStorage.setItem('state', JSON.stringify(state))
        location.reload();
}





function getScore() {

    let score = 0
    let getData = JSON.parse(localStorage.getItem('state'));

    console.log('getData', getData)
    getData.data.forEach((ques, indx) => {
        if(ques.correct_answer === getData.answers[indx]) {
            score++
            console.log('true')
            console.log(score)
        }
    })

    alert(`your score (${score})`)
    return clear();
}







const timer = document.getElementById('timer');


let timeLeft = 300, startTime, interval, isRunning = false;


function startTimer() {

    if (isRunning) return;

    isRunning = true;

    startTime = Date.now();

    localStorage.setItem('quizStartTime', startTime);
    localStorage.setItem('quizDuration', timeLeft);

    interval = setInterval(updateTimer, 100);
}


function updateTimer() {
    let elapsed = Math.floor((Date.now() - startTime) / 1000);

    let remaining = timeLeft - elapsed;

    let minutes = Math.floor(remaining / 60);
    let seconds = remaining % 60;

    timer.textContent = `${(minutes < 10 ? ('0' + minutes) : minutes)} : ${(seconds < 10 ? ('0' + seconds) : seconds )}`


    if(remaining <= 0) {
        remaining = 0;
        clearInterval(interval);
        isRunning = false;

        localStorage.removeItem('quizStartTime');
        localStorage.removeItem('quizDuration');
        alert('Time Out');
        
        return getScore();
    }

}


window.onload = () => {
    let savedStart = localStorage.getItem('quizStartTime');

    if(savedStart) {
        startTime = parseInt(savedStart);
        timeLeft = parseInt(localStorage.getItem('quizDuration'));
        isRunning = true;

        interval = setInterval(updateTimer, 100);
        updateTimer();
    }
}









// Call Stack

// web api


// event loop


// callback queue
//   --settimeout
//   --promise

    
// let names = (...params) => `String [${ params.join("], [") }] => Done !`;

// console.log( names('Osama', 'Mohamed', 'Ali', 'Ibrahim') );

// let arr = [20, 50, 10 , 60]

// let calc = (one, two, ...nums) => one + two + nums[0];


// console.log(calc(10, 20, 60))