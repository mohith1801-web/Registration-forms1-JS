var textarea = document.querySelector("textarea")
var numof =document.querySelector(".txta_2 p")
var alet = document.querySelector(".maxc")
var notify = document.querySelector(".main_sub")

textarea.addEventListener("input",function(){
var text = textarea.value

var length =text.length
  
numof.textContent = length + "/200"

if(length >= 200){
  alet.style.color = "red"
}
})
// submit
 
function Submit(){
    alert("Submited Sucessfully")
}