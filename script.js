const display = document.getElementById('display');
const btnDiv = document.getElementById('btnDiv');

let resetDisplayOnNextInput = false;

btnDiv.addEventListener('click', (event) =>{

  const button = event.target.closest('.buttons');

  // if no buttons found return 
  if(!button) return;

  //extract the dataset values from the buttons
  const value = button.dataset.value;
  const action = button.dataset.action;
  const isClear = 'clear' in button.dataset;

  //1. handeling numbers and decimals
  if( value !== undefined){
    //if calculation just happened , overwirte the display on the new button value
    if(resetDisplayOnNextInput){
      display.textContent = value === '.' ? '0.' : value;
      resetDisplayOnNextInput = false;
      return;
    }

  //prevnet user from using multiple decimals in single number string
  if(value === '.' && display.textContent.split(/[^0-9.]+/).pop().includes('.')){
    return;
  }

  //overwrite the default 0 string or add the new character
  if(display.textContent === '0' && value !== '.'){
    display.textContent = value;
  }else{
    display.textContent += value;
  }
 }

  // 2. Handeling the operator buttons
  if(action === 'operator') {
    
    resetDisplayOnNextInput =false;

 

    if(button.textContent === '%'){
      const lastChar = display.textContent.trim();

      if(lastChar.endsWith('/100')){
        return;
      }

      display.textContent += '/100';
      return;
    }   

    //don't let the user type operator button consecutively
    const lastChar = display.textContent.trim().slice(-1)  
    if(['+', '-', '*', '/', '%'].includes(lastChar)) {


      display.textContent = display.textContent.trim().slice(0, -1) + `${ button.textContent}`;
      return;

    }
  
    display.textContent += ` ${ button.textContent} `;
  }

  //3. Handeling clear function (CLR) ---
  if(isClear){
    display.textContent = '0';
    resetDisplayOnNextInput = false;

  }

  //4. HANDLE SINGLE CHARACTER EREASE (DEL)
  if(action === 'delete'){
    resetDisplayOnNextInput = false;
    let currentText = display.textContent.trim();

    if(currentText.length > 1){
      display.textContent = currentText.slice(0, -1).trim();
    }else{
      display.textContent = "0";
    }
  }

  //5. Execute Calculation "="
  if(action === "calculate"){
    try{
      const expression = display.textContent;

      const computationResult = new Function(`return ${expression}`) ();

      if(computationResult % 1 !== 0){
        display.textContent = Number(computationResult.toFixed(8)).toString();
      }else{
        display.textContent = computationResult;
      }

      resetDisplayOnNextInput = true;

    }catch(error){
      display.textContent = "Error";
      resetDisplayOnNextInput = true;
    }
  }
  
});

