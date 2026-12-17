class HashMap {
    constructor(loadFactor) {
        this.loadFactor = loadFactor;
        this.capacity = 16;
        this.hashMap = [];
        this.size = 0;
    }

    getLoadFactor() {
        return this.loadFactor;
    }

    getCapacity() {
        return this.capacity;
    }

    hash(key) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
            hashCode = hashCode % this.capacity;
        }

        return hashCode;
    }

    set(key, value) {
        //check load factor and double it

        const index = this.hash(key);

        for (let i = 0; i < this.capacity; i++) {

            if (index < 0 || index >= this.capacity) {
                throw new Error("Trying to access index out of bounds");
            } 

            console.log(i);
            console.log(index);

            if (this.hashMap[index+i] === undefined) {
                this.hashMap[index+i] = [key, value];
                i = undefined;
                console.log('exited')

            } else if (this.hashMap[index] !== undefined) { //Checks for same key to update value
                if(this.hashMap[index][0] === key){       
                    console.log('matched');
                    this.hashMap[index] = [key, value];
                    i = undefined;
                }
            }
        }






        //Need logic for collision
        
        
        console.log(this.hashMap)
    }
};

const myHash = new HashMap;
myHash.set("grillgrut", "Dylan Silva");
myHash.set("grillgrut", "Dylan Sil");
myHash.set("rhrt", "Briain Bruh") 
myHash.set("rhrt", "Briain Br") // When updating a keyvalue pair that has moved because of colision it does not update it 
