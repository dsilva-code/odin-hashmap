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

            console.log(i);
            console.log(index);

            if (this.hashMap[index+i] === undefined) {

                if (index < 0 || index >= this.capacity) {
                    throw new Error("Trying to access index out of bounds");
                } 

                this.hashMap[index+i] = [key, value];
                this.size++;
                i = undefined;
                console.log('exited')

            } else if (this.hashMap[index+i] !== undefined) { //Checks for same key to update value

                if (index < 0 || index >= this.capacity) {
                    throw new Error("Trying to access index out of bounds");
                } 

                if(this.hashMap[index+i][0] === key) {       
                    console.log('matched');
                    this.hashMap[index+i] = [key, value];
                    i = undefined;
                }
            }
        }
        
        console.log(this.hashMap)
    }

    get(key) {
        const index = this.hash(key);

        if(this.hashMap[index] === undefined) {
            return undefined;
        }

        if(this.hashMap[index][0] === key) {
            return this.hashMap[index][1];

        } else {

            for (let i = 1; i < this.capacity; i++) {
                if(this.hashMap[index+i] === undefined) {
                    return undefined;
                }

                if(this.hashMap[index+i][0] === key) {       
                    console.log('matched');
                    return this.hashMap[index+i][1];
                }
            }
        }
    }

    has(key) {
        const index = this.hash(key);

        if(this.hashMap[index] === undefined) {
            return false;
        }

        if(this.hashMap[index][0] === key) {
            return true;

        } else {

            for (let i = 1; i < this.capacity; i++) {
                if(this.hashMap[index+i] === undefined) {
                    return false;
                }

                if(this.hashMap[index+i][0] === key) {       
                    console.log('matched');
                    return true;
                }
            }
        }
    }

    remove(key) {
        const index = this.hash(key);

        if(this.hashMap[index] === undefined) {
            return false;
        }

        if(this.hashMap[index][0] === key) {
            this.hashMap.splice(index, 1);
            this.size--;
            return true;

        } else {

            for (let i = 1; i < this.capacity; i++) {
                if(this.hashMap[index+i] === undefined) {
                    return false;
                }

                if(this.hashMap[index+i][0] === key) {       
                    this.hashMap.splice(index, 1);
                    this.size--;
                    return true;
                }
            }
        }
    }

    length() {
        return myHash.size;
    }

    clear() {
        const emptyHashMap = [];
        this.hashMap = emptyHashMap;
    }

    keys() {
        const keyArray = [];
        let counter = 0;
         

        for (let i = 0; i < this.capacity; i++) {

            if(counter === this.size) {
                return keyArray;
            }

            if (this.hashMap[i] === undefined) {

            } else if (this.hashMap[i] !== undefined) {
                keyArray.push(this.hashMap[i][0])
                counter++;
            }
        }
    }

    values() {
        const valuesArray = [];
        let counter = 0;


        for (let i = 0; i < this.capacity; i++) {

            if(counter === this.size) {
                return valuesArray;
            }

            if (this.hashMap[i] === undefined) {

            } else if (this.hashMap[i] !== undefined) {
                valuesArray.push(this.hashMap[i][1])
                counter++;
            }
        }
    }
    
    entries() {
        const pairsArray = [];
        let counter = 0;

        for (let i = 0; i < this.capacity; i++) {

            if(counter === this.size) {
                return pairsArray;
            }

            if (this.hashMap[i] === undefined) {

            } else if (this.hashMap[i] !== undefined) {
                pairsArray.push([this.hashMap[i][0], this.hashMap[i][1]])
                counter++;
            }
        }
    }
};

const myHash = new HashMap;
myHash.set("grillgrut", "Dylan Silva");
myHash.set("grillgrut", "Dylan Sil");
myHash.set("rhrt", "Briain Bruh") 
myHash.set("rhrt", "Briain Br") 
myHash.set("Ron", "Briain Br") 
console.log(myHash.get("rhrt"));
console.log(myHash.has("grifllgrut"));

console.log(myHash.length());
console.log(myHash.hashMap)
console.log(myHash.keys())
console.log(myHash.values());
console.log(myHash.entries())