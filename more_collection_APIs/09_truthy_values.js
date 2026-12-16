const compact = (items) => items.filter((item) => Boolean(item));
console.log(compact([0, "0", false, 2, "", null, "hi", []]));
