class HashMap {
    constructor(loadFactor) {
        this.loadFactor = loadFactor;
        this.capacity = 16;
        this.hashMap = [];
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
        console.log(hashCode);
        return hashCode;
    }

    set(key, value) {
        //check load factor;

        const index = this.hash(key);

        if (index < 0 || index >= this.capacity) {
            throw new Error("Trying to access index out of bounds");
        } else {
            this.hashMap[index] = value;
        }
        
        console.log(this.hashMap);

        //Do the colision part 
    }
};

const myHash = new HashMap;
myHash.set("grillgrut", "Dylan Silva");