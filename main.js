function forEachCustom(arr, callback) {
  // Тут ми використовуємо звичайний цикл for
  // бо forEachCustom імітує forEach, а не використовує його
  for (let i = 0; i < arr.length; i++) {
    // Викликаємо коллбек для кожного елемента
    callback(arr[i], i);
  }
}

forEachCustom(["a", "b", "c"], (element, index) => {
  console.log(`${element} ${index}`);
});