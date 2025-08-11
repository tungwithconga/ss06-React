interface iHuman {
    name: string;
    age: number;
    walk(): void;
}
abstract class Human {
    id: number;
    name: string;
    walk(){

    }
    abstract makesound(): void;
}
class Dev extends Human {
    
}