function getTime() {
    var time = new Date().toLocaleString();
    var disTime = document.querySelector("#timeIs");
    disTime.innerHTML = time
};
setInterval(getTime, 1000);

console.log("If your reading this in console; um, thats not good.")
console.log("Create an issue or contact me on github @sky-src")