const partitionBy = (items, selectKey) => {
  const groups = [[]];
  for(const item of items){
    if(selectKey(item)===selectKey(groups.at(-1)[0])){
      groups.at(-1).push(item);
    }
    else{
      groups.push([item])
    }
  }
  return groups.slice(1);
};
console.log(partitionBy([1, 3, 2, 4, 5, 7, 8, 10], (n) => n % 2));
console.log(partitionBy([1,3,5,7], (n) => n % 2));
