const form = document.getElementById("myForm");

form.addEventListener("submit", function(e){
    e.preventDefault();

    const formData = new FormData(form);

    for (let [key, value] of formData) {
        console.log(key, value);
    }
});