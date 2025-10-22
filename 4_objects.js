// const STUDENT_TRIBE = []
// console.log(STUDENT_TRIBE)

// const charan={
//     name : "charan",
//     dob : "04/12/2003",
//     highSchool : "Bhashyam High School",
//     Experience : "3 Months",
//     Graduated : true
// }

// const keerthi={
//     name : "keerthi",
//     dob : "04/12/2003",
//     highSchool : "Bhashyam High School",
//     Experience : "3 Months",
//     Graduated : true
// }

// function pushObject(){
//     STUDENT_TRIBE.push(charan)
//     STUDENT_TRIBE.push(keerthi)
// }
// pushObject()

// //object stores at heap memory



const STUDENT_TRIBE = []
function addstudent(students){
    STUDENT_TRIBE.push(students)
}

function display(){
    console.log(STUDENT_TRIBE)
}

const charan = forObject("charan", 24, "12-22-2222")
const mintu= forObject("mintu",23,"37-68-7667")
addstudent(charan)
addstudent(mintu)
