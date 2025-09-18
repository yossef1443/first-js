document.getElementById("one").style.color="red";
document.getElementById('change').onclick=function(){
  document.getElementById('date').innerHTML=Date()  } 

document.getElementById('turn on').onclick=function(){
  document.getElementById('image').src="img/منوره.gif"}

document.getElementById('turn off').onclick=function(){
  document.getElementById('image').src="img/مطفيه.gif"}

// <<<=====================>>>
// <<<=====================>>>
// <<<=====================>>>

document.getElementById("sec").style.color="green";

function converdollar(){
  var dollar= document.getElementById("dollar").value;
  var result = document.getElementById('result');

  result.innerHTML=dollar*50;
  if (isNaN(dollar))
    {
     result.innerHTML="please inter a number";
      return false;
    }

    else if (dollar=="")
    {
        result.innerHTML="you don,t enter any thing";
           return false;
    }
   
    else if (dollar<0)
    {
      result.innerHTML="please inter a postive number";
         return false;
    }

    else if(dollar==0)
    {
      result.innerHTML="you input a zero with your completed mental health";
         return false;
    }
      
    else (dollar>0)
    {
       result.innerHTML="your pounds :"+dollar*50+" Egyptian pounds"
      return false;
    }


}


