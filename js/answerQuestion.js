import answerAndQuestion from "./answerData.js";


let current = 0
let point = 0
const quiz_container = document.querySelector(".quiz-container");
const pointSpan = document.querySelector("#point")
pointSpan.innerText = "Point: " + " " + point
const button = document.querySelector("button");
button.classList.add("disabled")


const modalBlock = document.createElement("div");
modalBlock.className = "modal";
const modalHeader = document.createElement("h2");
modalHeader.innerText = `Wow You Get ${point} Point`
const restartBtn = document.createElement("button");
restartBtn.className = "restartBtn";
restartBtn.innerText = "Restart the Game"
restartBtn.addEventListener("click", () => {
    point = 0;
    pointSpan.innerText = "Point: " + " " + point
    answerAndQuestion.sort(() => Math.random() - 0.5);
    current = 0
    modalBlock.classList.remove("active")
    renderQuestion()
})
modalBlock.append(modalHeader, restartBtn)

document.body.append(modalBlock)



button.addEventListener("click", () => {
    button.classList.add("disabled")
    if (current === answerAndQuestion.length - 1) {
        modalBlock.classList.add("active")
        modalHeader.innerText = `Wow You Get ${point} Point`
        return
    }

    else {
        current++
        renderQuestion()
    }


})


function renderQuestion() {
    quiz_container.innerHTML = ""
    const question = document.createElement("div");

    question.className = "question"
    question.id = answerAndQuestion[current].id
    const h3 = document.createElement("h3");
    h3.innerText = answerAndQuestion[current].question
    question.append(h3);

    answerAndQuestion[current].variants.forEach((item) => {
        const label = document.createElement("label");
        label.className = "option"
        const inputRadio = document.createElement("input");
        inputRadio.type = "radio"
        inputRadio.value = item
        inputRadio.name = `question_${current}`
        const span = document.createElement("span");
        span.innerText = item;
        label.append(inputRadio, span)
        label.classList.remove("right")
        question.append(label);
        inputRadio.addEventListener("change", () => {
            button.classList.remove("disabled")

            const rightAnswer = answerAndQuestion[current].rightAnswer;
            const option = question.querySelectorAll(".option");
            option.forEach((el) => {
                el.classList.remove("right");
                el.classList.remove("wrong")
            })

            option.forEach((opt) => {
                const inputVal = opt.querySelector("input");
                if (inputVal.value === rightAnswer) {
                    opt.classList.add("rightActive")
                }
                if (inputVal.value !== rightAnswer) {
                    opt.classList.add("default")
                }
            })

           
            if (inputRadio.value === rightAnswer) {
                label.classList.add("right")
                point++
                pointSpan.innerText = "Point" + " " + point
            } else {
                label.classList.add("wrong")
                return point
            }
        })

    })
    quiz_container.append(question, button, pointSpan);

    console.log(answerAndQuestion[current]);
}
renderQuestion()

