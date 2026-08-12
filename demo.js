 
 var score=10;
 function check(){
   var input=Number(document.querySelector("#num").value);
  var a=Math.floor(Math.random()*10)+1;
  
 if(input===a){
  
  if(score===10){
    document.getElementById("u").innerHTML="you'r right!";
    document.getElementById("i").innerHTML="Score:"+score;
    alert("you Won The game!")
  }
  else{
    score=score+1;
  document.getElementById("u").innerHTML="you'r right!";
  document.getElementById("i").innerHTML="Score "+score;
  }
  
 }
 else{
  score=score-1;
  document.getElementById("u").innerHTML="you'r wrong!";
  document.getElementById("i").innerHTML="Score: "+score;

 }
 if(score<=0){
  alert("You Lost the game");
 }
 }