function convert(){

    let value = parseFloat(document.getElementById("value").value);
    let type = document.getElementById("type").value;
    let result;

    if(isNaN(value)){
        document.getElementById("result").innerText =
        "Please enter a valid number";
        return;
    }

    switch(type){

        case "m-km":
            result = value / 1000 + " km";
            break;

        case "km-m":
            result = value * 1000 + " m";
            break;

        case "in-cm":
            result = (value * 2.54).toFixed(2) + " cm";
            break;

        case "cm-in":
            result = (value / 2.54).toFixed(2) + " in";
            break;

        case "ft-m":
            result = (value * 0.3048).toFixed(4) + " m";
            break;

        case "m-ft":
            result = (value / 0.3048).toFixed(2) + " ft";
            break;

        case "yd-m":
            result = (value * 0.9144).toFixed(4) + " m";
            break;

        case "m-yd":
            result = (value / 0.9144).toFixed(2) + " yd";
            break;

        case "mi-km":
            result = (value * 1.60934).toFixed(2) + " km";
            break;

        case "km-mi":
            result = (value / 1.60934).toFixed(2) + " mi";
            break;

        case "kg-g":
            result = value * 1000 + " g";
            break;

        case "g-kg":
            result = value / 1000 + " kg";
            break;

        case "c-f":
            result = (value * 9/5 + 32).toFixed(2) + " °F";
            break;

        case "f-c":
            result = ((value - 32) * 5/9).toFixed(2) + " °C";
            break;

        case "c-k":
            result = (value + 273.15).toFixed(2) + " K";
            break;

        case "k-c":
            result = (value - 273.15).toFixed(2) + " °C";
            break;

        case "f-k":
            result = ((value - 32) * 5/9 + 273.15).toFixed(2) + " K";
            break;

        case "k-f":
            result = ((value - 273.15) * 9/5 + 32).toFixed(2) + " °F";
            break;

        case "min-sec":
            result = value * 60 + " sec";
            break;

        case "sec-min":
            result = (value / 60).toFixed(2) + " min";
            break;

        case "ms-kmh":
            result = (value * 3.6).toFixed(2) + " km/h";
            break;

        case "kmh-ms":
            result = (value / 3.6).toFixed(2) + " m/s";
            break;

        case "kmh-mph":
            result = (value * 0.621371).toFixed(2) + " mph";
            break;

        case "mph-kmh":
            result = (value * 1.60934).toFixed(2) + " km/h";
            break;
    }

    document.getElementById("result").innerText =
    "Result: " + result;
}