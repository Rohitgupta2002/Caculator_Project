// let  input=document.getElementById('inputBox');
// let button=document.querySelectorAll('button');


// let string="";
// let arr=Array.from(button);
// arr.forEach(button =>{
//     button.addEventListener('click',(e) =>{
//         if(e.target.innerHTML == '='){
//             string= eval(string); 
//             input.value=string; 
//         }

//         else if(e.target.innerHTML == 'Ac'){
//             string="";
//             input.value=string;
//         }
//         else if(e.target.innerHTML == 'DEL'){
//               string=string.substring(0,string.length-1);
//               input.value=string;
            
//         }
//         else{
//              string+=e.target.innerHTML; 
//         input.value=string; 
//         }
       
//     })
// })


// 1. Get the input box where result will be shown
let inputBox = document.getElementById("inputBox");

// 2. Get all buttons of the calculator
let buttons = document.querySelectorAll("button");

// 3. This variable will store the calculation as text
let expression = "";

// 4. Run a loop on each button
buttons.forEach(function (btn) {

    // 5. Add click event to every button
    btn.addEventListener("click", function () {

        // Store button text (like 1, 2, +, =, DEL)
        let buttonText = btn.innerHTML;

        // 6. If "=" button is clicked
        if (buttonText === "=") {
            expression = eval(expression);   // calculate
            inputBox.value = expression;     // show result
        }

        // 7. If "Ac" button is clicked
        else if (buttonText === "Ac") {
            expression = "";                 // clear everything
            inputBox.value = expression;
        }

        // 8. If "DEL" button is clicked
        else if (buttonText === "DEL") {
            expression = expression.slice(0, -1); // remove last character
            inputBox.value = expression;
        }

        // 9. For all number & operator buttons
        else {
            expression = expression + buttonText; // add value
            inputBox.value = expression;
        }
    });
});




