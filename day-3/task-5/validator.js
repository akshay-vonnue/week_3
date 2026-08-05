let rules = {
    name:{
        required:true,
        minLength:6,
        maxLength:15,
        pattern:'/^[A-Za-z]+/',
    },
    email:{
        required:true,
        pattern:'/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/.'
    },
    phone:{
        required:true,
        pattern:'^[6-9]\d{9}$'
    },
    height:{
        required:true,
    },
    portfolio:{
        pattern:'^https?:\/\/(?!.*:\/\/)\S+'
    },
    date_of_birth:{
        pattern:'/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/'
    },
}

class FormValidator{
    constructor(form,rules){
        this.form = form,
        this.rules = rules
    }
    
    validator = (key,value)=>{
        // let fieldRules = rules[key]
        // rules = Object.keys[fieldRules];
        // console.log(fieldRules)
        // console.log(key,":",value)
        let fieldRules = rules[key]
        // console.log(fieldRules)
        validate(fieldRules,value,key);
        // let ruleKeys = Object.keys(fieldRules)
        // console.log(ruleKeys)
    }
}



let form = document.querySelector("form")
console.log(form)
let validatorInstance = new FormValidator(form,rules)


document.querySelector("button").addEventListener('click',(e)=>{
    e.preventDefault()
    const formdata = new FormData(form);
    console.log(formdata)
    for([key,value] of formdata){
        validatorInstance.validator(key,value)
    }
})

document.querySelector("input").addEventListener('blur',(e)=>{
    let targetElement = e.target.getAttribute("name")
    let fieldRules = rules[targetElement]
    // validate(fieldRules,e.target.value,targetElement)
    validatorInstance.validator(targetElement,e.target.value)
})

function validate(rules,inputValue,input){
    for( let [rule,value] of Object.entries(rules)){
        switch(rule){
            case 'required':
                if(!inputValue){
                    showError(input,`${input} is required`)
                }else{
                    // span.classList.add('hide-error')
                }
                break;
            case 'minLength':
                if(inputValue.length < value){
                    console.log(`error:min error`)
                    showError(input,`${input} should be atleast ${value}`)
                }
                break;
            case 'maxLength':
                if(inputValue.length > value){
                    console.log(`error:max error`)
                    showError(input,`${input} should be atmost ${value}`)
                }
                break;
            case 'pattern':
                console.log(value)
                if(new RegExp(value).test(inputValue)){
                    console.log('error in regular expression',value,inputValue)
                    showError(input,`Invalid format`)
                }
                break;
            default:
                console.log('error')
                break;
        }
    }
    
}

function showError(input,errorMessage){
    console.log(input,":",errorMessage)
    let inputField = document.getElementById(input)
    console.log(inputField)
    let span =  inputField.closest("p").querySelector("span");
    span.innerText = errorMessage
    console.log(span)
    span.classList.remove('hide-error')
}