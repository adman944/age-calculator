const btn = document.getElementById("agebtn")
const dob = document.getElementById("birthday")
const result = document.getElementById("result")

function calculateAge(){
    const dobValue = dob.value
    if(dobValue === ""){
        alert("Please Enter Your Date of Birth")
    }else{
        const age = getAge(dobValue)
        result.innerText = `You are ${age} ${age > 1 ? "Years" : "Year"} Old.`
    }
}

function getAge(dobValue){
    const today = new Date()
    const birthday = new Date(dobValue)
    let age = today.getFullYear() - birthday.getFullYear()
    const birthday_passed = today.getMonth() > birthday.getMonth() || (today.getMonth() === birthday.getMonth() && today.getDay() > birthday.getDay())
    if(!birthday_passed){
        age--
    }else{
        age
    }
    return age
}

btn.addEventListener("click",calculateAge)