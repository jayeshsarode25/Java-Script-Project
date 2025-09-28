class Libarary{
    constructor(){
        this.books = []; //saari books ka report yaha par hai
    }
    addBook(book){
        this.books.push(book);
    }
    listAllBooks(){
        this.books.forEach(function(book){
            console.log(book);
        })
    }
}

class Book{
    constructor(name,price,isbn,author){
        this.name = name;
        this.price = price;
        this.isbn = isbn;
        this.author = author;
        this.readStatus = false;
    }
    info(){
        console.log(`${this.name} is written by ${this.author} and you have ${this.readStatus ? "read it" : "not read it"} and is available in amazon and it price is ${this.price}`);      
    }
    changeReadStatus(){
        this.readStatus = !this.readStatus;
    }
}


let book1 = new Book("health","120","eweqsdf32r4rd","jayesh sarode");
