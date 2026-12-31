function colorchange(){
    var text=document.getElementById("mytext");
    text.style.color="red";
}            

const items=["red","blue","green","orange","pink"];
let index=1;

function multiplecolorchange(){
    var text=document.getElementById("newtext");
    text.style.color=items[index];
    index=(index+2)%items.length;
}
function showTime() {
	document.getElementById('currentTime').innerHTML = new Date().toUTCString();
}
showTime();
setInterval(function () {
	showTime();
}, 1000);