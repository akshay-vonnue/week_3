let product = [
    {
        id:0,
        name:"Lenovo thinkpad plus",
        price:1000,
    },
    {
        id:1,
        name:"Lenovo thinkpad pro",
        price:1000,
    },
    {
        id:2,
        name:"Lenovo thinkpad air",
        price:2000,
    },
    {
        id:3,
        name:"Lenovo thinkpad max",
        price:3000,
    },
    {
        id:4,
        name:"Lenovo thinkpad nto",
        price:4000,
    },
]

let cart = []

let cartHistory = []

let priceElement = document.querySelector(".price")
let productList = document.querySelector(".product-list");
let cartList = document.querySelector(".cart-list")

function saveToStorage(){
    console.log("saved to storage")
    let stringifiedObject = JSON.stringify(cartHistory)
    localStorage.setItem('cartHistory',stringifiedObject);
}

function fetchHistory(){
    let history = localStorage.getItem('cartHistory')
    let parsedObject = JSON.parse(history)
    if(history){
        cartHistory = parsedObject
        console.log("init cart",cartHistory)
        renderCart(cartHistory[cartHistory.length-1])
    }
}

fetchHistory()


// observer

class DisplayDevice{
    constructor(name){
        this.name = name
    }

    update(overAllPrice){
        console.log(`This is total amount to pay : ${overAllPrice}`);
    }
}


const display = new DisplayDevice("sony SM10");
console.log(display)


// cart
class Cart{
    constructor(product,cart){
        this.product = product
        this.cart = cart
        this.observers = []
        this.priceSum = 0
    }

    idDiscountApplied = false;
    priceSum = 0;

    addObserver(observer){
        this.observers.push(observer)
    }

    notifyObservers(){

        console.log('called notify observers',this.observers);

        this.observers.forEach(observer =>{
            console.log('calling',observer,"with",this.priceSum)
            observer.update(this.priceSum)
        })
    }

    getTotal(){
        console.log(`get total called:`,this.cart)

        let initialPrice = 0;
        if(this.cart.length != 0){
            this.priceSum = this.cart.reduce(
            (accumulator,item) => accumulator + (item.price * item.quantity),initialPrice 
            )
        }
        console.log("new sum",this.priceSum)
        priceElement.innerText = this.priceSum
        console.log("priceElement.innerHTML", priceElement.innerText)

        return new Cart(product,cart)
    };

    applyCoupon(){
        if(!this.idDiscountApplied){
            priceElement.innerHTML = priceElement.innerHTML * (0.5);
            this.idDiscountApplied = true;
            return new Cart(product,cart)
        }
    }

    addToCart(item){
        let isNew = true;
        console.log('addtoCart called')
        console.log(`history:`,cartHistory)

        const quantityUpdatedCart = this.cart.map(cartItem=>{
            console.log(cartItem)
            if(cartItem.productId === item.id){
                console.log('inside')
                isNew = false
                return {...cartItem,quantity:++cartItem.quantity}
            }else{
                return cartItem
            }
        })
        
        if(isNew){
            this.notifyObservers()
            return new Cart(product,[...this.cart,{
                id: cart.length === 0 ? 0 : cart[cart.length - 1].cardId + 1,
                productId:item.id,
                name:item.name,
                price:item.price,
                quantity:1,
            }])
        }else{
            this.notifyObservers()
            return new Cart(product,quantityUpdatedCart)
        }
    }

    removeFromCart(itemid){
        // let product = this.cart.find((item) => item.productId === itemid)
        // console.log('product:',product)
        // let productIndex = this.cart.indexOf(product)
        // console.log('product index :',productIndex);
        // console.log(cart)
        // this.cart.splice(productIndex,1)
        // console.log(`cart inside remove:`,cart)  
        // this.getTotal()
        // return new Cart(this.product,this.cart)
        console.log(`history:`,cartHistory)
        this.notifyObservers()
        console.log('breakpoint')
        console.log("filtered cart:",this.cart.filter((item)=> {
            if(item.productId !== itemid){
                console.log("remove ??",item.productId,":",itemid)
                return item;
            }
        }))
        console.log('breakpoint 2')


        return new Cart(this.product,this.cart.filter((item)=> {
            if(item.productId !== itemid){
                console.log("remove ??",item.productId,":",itemid)
                return item;
            }
        }))

    }
}

// class Product{
//     constructor(name,price){
//         this.name = name;
//         this.price = price;
//     }
// }

// let product = [
//     new Product("Lenovo Thinkpad pro",2000),
//     new Product("Lenovo Thinkpad air",3000),
//     new Product("Lenovo Thinkpad max",4000),
//     new Product("Lenovo Thinkpad note",1000),
// ]

// product rendering


// console.log(productList)
let history = localStorage.getItem('cartHistory')
let parsedObject = JSON.parse(history)

let cartInstance = new Cart(product,cart)
cartHistory.push(cartInstance)

if(!parsedObject){
    console.log("storing initial value")
    saveToStorage()
}

console.log("first:",cartHistory)

cartInstance.addObserver(display)

product.forEach((item)=>{
    let d = document.createElement("div");
    d.innerText = `$ ${item.price}`;
    let button = document.createElement('button')
    button.innerText="add to cart"
    let li = document.createElement("li")
    li.innerText = `${item.name}`
    li.setAttribute("id",`${item.id}`)

    li.appendChild(d)
    li.appendChild(button)

    console.log(item)

    // add button
    button.addEventListener('click',()=>{
        console.log("cart 1",cartInstance)
        console.log(`history:`,cartHistory)


        let cartInstance2 = cartInstance.addToCart(item)
        cartHistory.push(cartInstance2)
        saveToStorage()

        renderCart(cartInstance2)
        cartInstance2.getTotal()

        cartInstance = cartInstance2
        

        console.log("cart 1",cartInstance)
        console.log(cartInstance === cartInstance2)
        console.log("cart 2",cartInstance2)
    })

    productList.appendChild(li)
})

document.querySelector(".apply-button").addEventListener('click',()=>{
    let carInstance = cartInstance.applyCoupon()
})

// console.log(cartList)

// function rendercart(){
//     console.log(`render cart`)
//     cart.forEach((item) => {
//     let d = document.createElement('div');
//     let incrementButton = document.createElement("button");
//     incrementButton.textContent = `&uparrow;`

//     let decrementButton = document.createElement("button");
//     decrementButton.textContent = `&downarrow;`

//     let cancelButton = document.createElement('button')
//     cancelButton.innerText = 'cancel'

//     let li = document.createElement("li")
//     li.innerText = `${item.name}`
//     li.setAttribute("id",item.id)

//     li.appendChild(incrementButton)
//     li.appendChild(d)
//     li.appendChild(decrementButton)
//     li.appendChild(cancelButton)

//     cartList.appendChild(li)
// })
// }

function renderCart(cartObject){
    console.log('renderobject:',cartObject)
    console.log('card-object',cartObject.cart)



    let cartList = document.querySelector(".cart-list")
    cartList.replaceChildren()

    cartObject.cart.forEach((cartItem)=>{

        console.log("hi,",cartItem)
        let d = document.createElement('div');
        d.innerText = 1
        let incrementButton = document.createElement("button");
        incrementButton.innerText = `&uparrow;`
        let decrementButton = document.createElement("button");
        decrementButton.textContent = `&downarrow;`
        let cancelButton = document.createElement('button')
        cancelButton.innerText = 'cancel'


        cancelButton.addEventListener('click',(e)=>{
            console.log('clicked cancel button',cartObject.cart);
            console.log(cartObject)

            cartInstance = cartObject.removeFromCart(cartItem.productId)
            cartHistory.push(cartInstance)
            saveToStorage()
            renderCart(cartInstance)
            console.log('going to call newcart.gettotal() with cart:',cartInstance.cart)
            cartInstance.getTotal()


            console.log("inside cancel button:",cartObject === cartInstance)


            const listitem =  e.target.parentElement;
            cartList.removeChild(listitem)
            // cartObject.getTotal()
        })


        let li = document.createElement("li")
        li.innerText = `${cartItem.name}`
        li.setAttribute("id",cartItem.id)
        li.appendChild(incrementButton)

        incrementButton.addEventListener('click',()=>{
            d.innerText++
             console.log(`increment called`)
             console.log(cartObject.cart)
            cartObject.cart.forEach(element => {
                console.log(element.productId,":",cartItem.id)
                if(element.productId == cartItem.productId){
                    console.log("updated:",element.quantity)
                    element.quantity++;
                }
            });
            console.log(cartObject.cart)
            cartObject.getTotal()
        })

        li.appendChild(d)
        li.appendChild(decrementButton)
        decrementButton.addEventListener('click',()=>{
            if(d.innerText == 1) return
            d.innerText--
            cartObject.cart.forEach(element => {
                if(element.productId == cartItem.id){
                    element.quantity--;
                }
            });
            cartObject.getTotal()
        })
        li.appendChild(cancelButton)
        cartList.appendChild(li)
    })    
}

let i = cartHistory.length;
document.querySelector(".undo-button").addEventListener('click',()=>{
    console.log("cart?",cartHistory)
    console.log("cart history:",cartHistory.length)
    renderCart(cartHistory[cartHistory.length - 1])
     cartHistory[cartHistory.length -1].getTotal()
    cartHistory.pop()
})