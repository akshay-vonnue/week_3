const url = `https://jsonplaceholder.typicode.com/posts`;

const options = {
    method:`POST`,
    headers:{
        "Content-Type":"application/json"
    },
    body:JSON.stringify({
        "userId": 69,
        "id": 69,
        "title": "Vonnue",
        "body": "Vonnue Innovations pvt ltd"
    })
}

const fetchButton = document.querySelector(".fetch")
const abortButton = document.querySelector(".abort")

// ############  FETCH  #############
// let fetchPromise = fetch(url)

// fetchPromise.then((value)=>{
//     console.log(value.status);
//     console.log(value.headers)
// })

// ############  FETCH with CUSTOM ERROR  #############

// class HttpError extends Error{
//     constructor(message){
//         super(message)
//         this.name = "http error"
//     }
// }

// function fetchJSON(url,options){

//     const fetchedResponse = fetch(url,options)
    
//     fetchedResponse.then((response) =>{
//         if(!response.ok){
//             throw new HttpError("Something went wrong")
//         }
//         return response.json()
//     })
//     .then((data) => console.log(data))
// }

// fetchJSON(url,{method:`GET`})


// ########## FETCH with POST and returned data ###########
// function postContent(){
//     const response = fetch(url,options)
//     response.then((value)=> value.json())
//     .then((data)=>console.log(data))
// }

// postContent()

    // const controller = new AbortController()

    // fetch(url,{
    //     signal:controller.signal
    // })
    // .then(response => response.json())
    // .then(data => console.log(data))
    // .catch(error =>{
    //     if(error.name === 'AbortError'){
    //         console.log('request is aborted')
    //     }
    // })

    // setTimeout(()=>{
    //     controller.abort()
    // },50)