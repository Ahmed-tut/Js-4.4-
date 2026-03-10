function calculo(operaciones){
    let n1 = parseFloat(document.getElementById("num1").value);
    let n2 = parseFloat(document.getElementById("num2").value);
    let result;

    switch(operaciones){
        case 0:
            result = n1 + n2;
        break;

        case 1:
            result = n1 - n2;
        break;

        case 2:
            result = n1 * n2;
        break;

        case 3:
            result = n1 / n2;
        break;
    }

    document.getElementById("output").innerHTML = result;
    


}