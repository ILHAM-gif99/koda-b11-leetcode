var chunk = function(arr, size) {
    let wadah = []
    let tamp = []
    for(let i=0; i<arr.length; i++){
        tamp.push(arr[i])
        if(tamp.length === size){
            wadah.push(tamp)
            tamp = []
        }
    }
    if(tamp.length > 0){
        wadah.push(tamp)
    }
    return wadah
};