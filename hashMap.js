class HashMap {
    constructor(loadFactor, capacity = 16) {
        this.loadFactor = loadFactor;
        this.capacity = capacity;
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



        const index = this.hash(key);
        console.log(index);
        console.log(this.capacity);
        for (let i = 0; i < this.capacity; i++) {

            if (this.hashMap[index+i] === undefined) {

                if (index < 0 || index >= this.capacity) {
                    throw new Error("Trying to access index out of bounds");
                } 

                this.hashMap[index+i] = [key, value];
                this.size++;

                if ((this.size/this.capacity) > this.loadFactor) {
                    this.capacity = this.capacity * 2;
                    this.resize()
                    //then call the resize which will create a new array with the new capacity using the previous values so they fit within and can get updated properly
                    //or capacity is decided after or event better within the funciton

                }
                i = undefined;


            } else if (this.hashMap[index+i] !== undefined) { //Checks for same key to update value

                if (index < 0 || index >= this.capacity) {
                    throw new Error("Trying to access index out of bounds");
                } 

                if(this.hashMap[index+i][0] === key) {       

                    this.hashMap[index+i] = [key, value];

                    if ((this.size/this.capacity) > this.loadFactor) {


                        this.capacity = this.capacity * 2;
                    }

                    i = undefined;
                }
            }
        }
        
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
        return this.size;
    }

    clear() {
        const emptyHashMap = [];
        this.hashMap = emptyHashMap;
        this.size = 0;
        console.log("Erased")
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

    resize() {

        console.log("resizing");
        const allPairs = this.entries();
        console.log(allPairs);

        this.clear();
        
        for (let i = 0; i < allPairs.length; i++) {
            this.set(allPairs[i][0], allPairs[i][1]);
        }
    }

};

const test = new HashMap(0.75);
test.set('apple', 'red')
test.set('banana', 'yellow')
test.set('carrot', 'orange')
test.set('dog', 'brown')
test.set('elephant', 'gray')
test.set('frog', 'green')
test.set('grape', 'purple')
test.set('hat', 'black')
test.set('ice cream', 'white')
test.set('jacket', 'blue')
test.set('kite', 'pink')
test.set('lion', 'golden')

test.set('lion', 'bright yellow')
test.set('kite', 'bright pink')


test.set('moon', 'silver') //should be size 13 thus a resize is in order

test.set('elephant', 'bright gray') //this is not correctly finding its original id to assign the new value
console.log(test.hashMap);

console.log(test.get("lion"));
console.log(test.has("lion"));
console.log(test.length());
console.log(test.entries());
