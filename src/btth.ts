interface IAnimal {
    name: string;
    private age: number;
    category: string;
    foodType: string;
    sound():string{
        return "Am thanh dong vat";
    }
    getDetails(): void {
        return `Name: ${this.name}, Age: ${this.age}, Category: ${this.category}, Food Type: ${this.foodType}`;
    }
    
}