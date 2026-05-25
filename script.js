function convertTemp() {

  let temp = document.getElementById("inputTemp").value;
  let unit = document.getElementById("unit").value;
  let result = document.getElementById("result");


  if (unit == "celsius") {

    let fahrenheit = (temp * 9/5) + 32;

    result.innerHTML = fahrenheit + " °F";
  }

  else {

    let celsius = (temp - 32) * 5/9;

    result.innerHTML = celsius + " °C";
  }

}