  // constructor doesn't return anything & start with capital
function Person(name , age){
    
    this.name = name;
    this.age = age;
}
Person.prototype.talk = function(){
    console.log(`hi my name is ${this.name}`);
};

