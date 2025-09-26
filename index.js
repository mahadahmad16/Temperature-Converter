const toFahrenheit = document.getElementById('toFahrenheit');
const toCelsius = document.getElementById('toCelsius');
const result = document.getElementById('result');
let temp;

function convert() {

const textbox = document.getElementById('textBox').value;
    if(toFahrenheit.checked){

        temp = Number(textbox);
        temp = temp * 9 / 5 + 32;
        result.textContent = `Conversion : ${temp}F`;
    }else if(toCelsius.checked){
        temp = Number(textbox);
        temp = (temp -32) * (5/9);
        result.textContent = `Conversion : ${temp}C`;

    }else{
        result.textContent = 'UNIT SELECT KAR!!';
    }

}