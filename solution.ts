const formatValue = (input: string | number | boolean): string | number | boolean  => {
    if(typeof input === "string") {
        return input.toUpperCase();
    } else if(typeof input === "number") {
        return input * 10;
    } else {
        if(input === true) {
            return false;
        }
        return true; 
    }
}


const getLength = (input: string | number[]): number =>{
    if(typeof input === "string"){
        return input.length;
    } else {
        return input.length;
    }
}


class Person {
    name: string;
    age: number;
    constructor(name: string, age: number){
        this.name = name;
        this.age = age;
    }
    getDetails(){
        return `'Name: ${this.name}, Age: ${this.age}'`;
    } 
}


type Books = {
    title: string;
    rating: number;
}
const filterByRating = (items: Books[]): Books[] => {
    return items.filter((item) =>
        item.rating >= 4
    );
};


type User ={
    id: number;
    name: string;
    email: string;
    isActive: boolean;
}
const filterActiveUsers = (users: User[]): User[] =>{
    return users.filter((item) =>
        item.isActive === true
    );
};


interface Book{
    title: string;
    author: string;
    publishedYear: number;
    isAvailable: boolean;
}
const printBookDetails = (books: Book) =>{
    const availability = books.isAvailable ? "Yes" : "No";
    console.log(`Title: ${books.title}, Author: ${books.author}, Published: ${books.publishedYear}, Available: ${availability}`);
}


const getUniqueValues =(array1: (number | string)[], array2: (number | string)[]): (number | string)[] =>{
    const result: (number | string) [] = [];
    for(const i of array1){
        let isDuplicate = false;
        for(const j of result){
            if(i === j){
                isDuplicate = true;
                break;
            }
        }
        if(!isDuplicate){
               result[result.length] = i;
            } 
    }
    for(const i of array2){
        let isDuplicate = false;
        for(const j of result){
            if(i === j){
                isDuplicate = true;
                break;
            }
        }
        if(!isDuplicate){
                result[result.length] = i;
            }
    }
    return result
}


type Product ={
    name: string;
    price: number;
    quantity: number;
    discount?: number;
};
const calculateTotalPrice = (products: Product[]): number =>{
    return products.reduce((total, product) =>{
        const basePrice = product.price * product.quantity;
        if(product.discount){
            const discountAmount = (basePrice * product.discount)/ 100;
            return total + (basePrice- discountAmount);
        }
        return total + basePrice;
    }, 0)
}; 
