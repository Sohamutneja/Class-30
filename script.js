var stu={"name":"Soham","age":14}
document.write(typeof(stu)+"<br>")

var qwe=JSON.stringify(stu) //coverts the student obj 2 json
document.write(qwe + "<br>")
document.write(typeof(qwe)+"<br>")

var rty=JSON.parse(qwe) // converts json 2 obj format
document.write(rty + "<br>")
document.write(typeof(rty) + "<br>")

function display(value)
{
    document.getElementById("uio").innerHTML = value;
    }
function calc(a,b, callback)
{
    let sum = a+b
    callback(sum);
}
calc(5,5, display);