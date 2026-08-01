"use strict"
let timerInput = document.getElementById('timer-input')
let stopBtn = document.querySelector('.stop')
let startBtn = document.querySelector('.start')
let resetBtn = document.querySelector('.reset')
// actions after click on start button
let setIntervalId ;
let entryValue ;
let startList = []
let stopList = []
let startBtnClicked = false

let startFunc = function() {
    // input validation
    if(timerInput.value === '' ||
        Number.isNaN(Number(timerInput.value)) === true ||
        Number(timerInput.value) === 0 ||
        Number(timerInput.value) < 0
    ){
        alert('ورودی قابل قبول نیست')
        return
    }else if (
        Number.isInteger(Number(timerInput.value)) === false
    ) {
        alert('فقط عدد صحیح قابل قبول است')
        return
    }
    let getInputValue = Number(timerInput.value)
    let getInputValueString = getInputValue.toString()

    if(timerInput.value !== timerInput.value.trim()){
        alert('فاصله در ورودی قابل قبول نیست')
        return
    }else if(getInputValueString.length > 6) {
        alert('وارد کردن ورودی بیشتراز 6 رقم قابل قبول نیست')
        return
    }
    else{
        startBtnClicked = true
    }
    if((parseInt(timerInput.value)) > 0 ) {
        startBtn.disabled = true
    }
    entryValue = parseInt(timerInput.value)
    if(stopBtn.disabled === false){
        if(startBtn.disabled === true){
            startList.push(entryValue)
        }
        console.log('شرط اول اجرا شد')

    }else if(stopBtn.disabled === true &&
        stopList[(stopList.length - 1)] !== timerInput.value
    ){
        console.log("شرط دوم اجرا شد")
            startList.push(entryValue)
            stopBtn.disabled = false
    }

    else{
        console.log('شرط سوم اجرا شد')
        stopBtn.disabled = false
    }
    console.log('start list :' + startList)
    if(startBtnClicked) {
        timerInput.disabled = true
    }
    setIntervalId = setInterval(function() {
    let timerValue = parseInt(timerInput.value)
    if(timerValue < 5) {
        timerInput.style.color = 'red'
    }

    if(timerValue < 2 ) {
        clearInterval(setIntervalId)
        timerInput.disabled = false
        startBtn.disabled = false
        timerInput.style.color = 'white'
    }
    timerValue--
    timerInput.value = timerValue
    if(timerValue === 0) {
        setTimeout(function() {
            alert('زمان به پایان رسید')
        },1)
    }
    },1000)

}
startBtn.addEventListener('click' , startFunc)
// actions after click on stop button
let stopFunc = function() {
    if(startBtn.disabled === true) {
    clearInterval(setIntervalId)
    stopBtn.disabled = true
    startBtn.disabled = false
    timerInput.disabled = false
    stopList.push(timerInput.value)
    console.log('stop list : ' + stopList)
    }
}
stopBtn.addEventListener('click' , stopFunc)
// actions after click on reset button
let resetFunc = function() {

    if(startBtn.disabled === true || stopBtn.disabled === true) {
        timerInput.value = startList[(startList.length - 1)]
        timerInput.style.color = 'white'
    }
}
resetBtn.addEventListener('click' , resetFunc)
