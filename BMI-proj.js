const form = document.querySelector('form');

form.addEventListener('submit', function(e){
    e.preventDefault()

    const height = parseInt(document.querySelector('#height').value);
    //this usercase will give you empty
    //const height = parseInt(document.querySelector('#height').value)
    
    const weight = parseInt(document.querySelector('#weight').value);

    const results = document.querySelector('#results');

    if(height === '' || height < 0 || isNaN(height)){
       results.innerHTML = `Please give a valid height ${height}`;
    }else if(weight === '' || weight < 0 || isNaN(weight)){
       results.innerHTML = `Please give a valid weight ${weight}`;
    } else {
        const bmi = (weight / ((height*weight)/10000)).toFixed(2)

        let msz = "";
        // show the result
        
        if (bmi < 18.5) {
            msz = "You are Underweight";
            } else if (bmi >= 18.5 && bmi < 25) {
            msz = "You are Normal";
            } else {
            msz = "You are Overweight";
            }
            results.innerHTML = `<span>${bmi} <br>${msz}</br></span>`
    }

});