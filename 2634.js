var filter = function(arr, fn) {
  let wadah = []
  let j = 0
  for(let i = 0; i < arr.length; i++){
    if(fn(arr[i],i)){
        wadah[j] = arr[i]
        j++
    }
  }
  return wadah
};