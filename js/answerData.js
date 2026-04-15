const answerAndQuestion = [
    {
        id: 1,
        question: "0.1 + 0.2 === 0.3",
        variants: [

            "True",
            "False",
            "Error",
            "undefined"

        ],
        rightAnswer: "False"
    },
    {
        id: 2,
        question: "console.log(true + true)?",
        variants: [

            "2",
            "true",
            "Error",
            "null"

        ],
        rightAnswer: "2"
    },
    {
        id: 3,
        question: "typeof null",
        variants: [
            "Object",
            "undefined",
            "String",
            "Number"
        ],
        rightAnswer: "Object"
    },
    {
        id: 4,
        question: "1 + '1'",
        variants: [
            "11",
            "2",
            "Error",
            "Null"
        ],
        rightAnswer: "11"
    },
    {
        id: 5,
        question: `
      let str = "hello world";
      console.log(str.toUpperCase())
      `,
        variants: [
            "Hello World",
            "HELLO WORLD",
            "hello world",
            "hello WORLD"
        ],
        rightAnswer: "HELLO WORLD"
    },
]

export default answerAndQuestion;