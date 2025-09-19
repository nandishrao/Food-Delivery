function findMaxNumber(arr) {
    let largest= 0;
    for (i of arr) {
        if (arr[i] > arr[i + 1]) {
            largest=arr[i];
            
        } else{
            largest=arr[i+1]
        }
        console.log(largest)
    }
    
    return largest;
}

//For the purpose of user debugging.
findMaxNumber([1, 2, 3, 4, 5]);

let arr = []
    const newreverseWord = sentence.split("")
    console.log(newreverseWord)
    for (let i = newreverseWord.lenght; i <= newreverseWord.lenght; i--) {
        arr.push(newreverseWord[i])
    }
    console.log(arr)