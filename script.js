function changeHeading() {




    let a = document.getElementById('heading')
    a.innerHTML = "hye <br>from js"
}

function bmi() {
    let Height = document.getElementById('Height').value
    let weight = document.getElementById('weight').value

    let category = ""
    console.log(Height);
    console.log(weight);

    let result = weight / (Height * Height)
    let lbmi = (result.toFixed(2));
    
    
    if (lbmi < 18) {
        category = "you are underweight "
    }
    else if (lbmi >= 18 && lbmi <= 25) {
        category = "you are normal weight "
    }
    else {
        
        category = "you are over weight t "
        
    }
    document.getElementById('result').innerText = `${result.toFixed(2)} ::: ${category}`
}