var num = prompt("enter a number :");

if ( num > 0 ){
    document.getElementById("number").innerHTML = "positive";
}
else if ( num < 0 ){
    document.getElementById("number").innerHTML = "negative";
}
else {
    document.getElementById("number").innerHTML = "zero";
}