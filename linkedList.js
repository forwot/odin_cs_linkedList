class Node {
    constructor(value){
        this.value = value;
        this.nextNode = null;
    }
}

class LinkedList {
    constructor(){
        this.first = undefined;
    }

    append(value){
        const newNode = new Node(value);
        if(!this.first){
            this.first = newNode;
        }
        else{
            let currentNode = this.first
            while(currentNode.nextNode){
                currentNode = currentNode.nextNode;
            } 
            currentNode.nextNode = newNode; 
        }
    }

    prepend(value){
        const newNode = new Node(value);
        const firstNode = this.first;
        this.first = newNode
        this.first.nextNode = firstNode
    }

    size(){
        let count = 0;
        let currentNode = this.first;
        while(currentNode){
            count+= 1;
            currentNode = currentNode.nextNode;
        }
        return count 
    }


    head(){
        if(!this.first)    return undefined;
        return this.first.value;
    }

    tail(){
        let currentNode = this.first;
        if(!currentNode)    return undefined
        while(currentNode.nextNode){
            currentNode = currentNode.nextNode;
        } 
        return currentNode.value
    }

    at(index){
        if(index<0) return undefined;

        let currentNode = this.first;
        for(let i=0; i<index; i++){
            if(!currentNode) return undefined;
            currentNode = currentNode.nextNode;
        }

        if(!currentNode)  return undefined;

        return currentNode.value
    }

    pop(){
        if(!this.first) return undefined 
        let firstNode = this.first;
        let nextNode = firstNode.nextNode;
        firstNode.nextNode = null;
        this.first = nextNode

        return firstNode.value
    }

    contains(value){
        let currentNode = this.first;
        while(currentNode){
            if(currentNode.value === value){
                return true
            }
            currentNode = currentNode.nextNode;
        } 
        return false
    }

    findIndex(value){
        let currentNode = this.first;
        let index = 0;
        while(currentNode){
            if(currentNode.value === value){
                return index
            }
            currentNode = currentNode.nextNode;
            index += 1;
        }
        return undefined;
    }

    toString(){
        if(!this.first) return undefined;

        let string = '';
        let currentNode = this.first;
        
        while(currentNode){
            string += `( ${currentNode.value} ) -> `;
            currentNode = currentNode.nextNode;
        }

        string += ' null';
        return string
    }
}

