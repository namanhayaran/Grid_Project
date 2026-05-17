const options = document.querySelectorAll('input[name="programming"]');
const result = document.querySelector("#output");
console.log(options);
console.log(result);

options.forEach(function (option) {
  option.addEventListener("change", function (e) {
    result.innerText = "your answer is " + e.target.value;
  });
});
