/*
Car
----------------------------------
- name: string
- type: string
- speed: int
- year: int
-----------------------------------
+ Car()
+ run(): void
+getInfo(): string

*/ 

class Car{
    constructor(_name){
        this.name = _name;
        this.image = "";
        this.type = "";
        this.color = ""
        this.speed = 0;
        this.year = 2025;
    }

    run(){}

    getInfo(){}
}

let car1 = new Car("BMW");
let car2 = new Car("KIA Morning");
// car1.name= "Poscher"
console.log(car1);
console.log(car2);