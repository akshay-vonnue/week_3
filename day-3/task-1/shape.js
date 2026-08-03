class Shape{
    constructor(name,color){
        this.name = name;
        this.color = color;
    }

    describe() {
        return("this is a shape")
    }

     static compare(a,b){
       return a  -  b;
    }
}


class Circle extends Shape{
    constructor(radius){
        super("circle","red")
        this.radius = radius
    }

    describe(){
        return(`this is a circle with radius ${this.radius}`)
    }

    area(){
        return 3.14 * this.radius * this.radius
    }

    perimeter(){
        return 2 * 3.14 * this.radius
    }
}

class Rectangle extends Shape{
    constructor(w,h){
        super("rectangle","blue")
        this.w = w;
        this.h = h;
    }

    describe(){
        return(`this is a rectangle with sides ${this.w} and ${this.h}`)
    }

    area(){
        return this.w * this.h
    }

    perimeter(){
        return 2 * this.w * this.h
    }
}

class Triangle extends Shape{
    constructor(b,h){
        super("Triangle","green")
        this.b = b
        this.h = h
    }

    describe(){
        return(`this is triangle with base ${this.b} and height ${this.h}`)
    }

    area(){
        return 0.5 * this.b * this.h
    }

    perimeter(){
        
    }
}

// let t = new Triangle(12,21)

// console.log(t.describe())

//SHAPE COLLECTION

class ShapeCollection{
    constructor(){
        this.collection = []
    }

    add(shape){
        this.collection.push(shape)
    }

    removeById(id){
        this.collection.splice(id,1)
    }

    getByType(type){
        return this.collection.filter(item => item.name === type)
    }

    sortByArea(){
        return this.collection.sort((a,b) => a.area() - b.area())
    }

    getTotalArea(){
        let accumulator=0;
        return this.collection.reduce((accumulator,b)=>accumulator + b.area(),accumulator)
    }
}

console.log(t instanceof Shape)
console.log (t.constructor.name)
console.log(Object.getPrototypeOf(t))


let circle = new Circle(12)
let circle2 = new Circle(13)
let rectangle = new Rectangle(2,2)
let triangle = new Triangle(12,2)

let collection = new ShapeCollection()
collection.add(circle)
collection.add(rectangle)
collection.add(triangle)
collection.add(circle2)


console.log(collection)


collection.removeById(1)


console.log(collection)
console.log( collection.getByType("rectangle"))


console.log(collection.getTotalArea())

