const form = document.getElementById("myForm");

form.addEventListener("submit", function(event) {

    event.preventDefault(); // stops page reload
    const formdata = new FormData(form);

   for (let [key, value] of formData) {
        console.log(key, value);
    }
    




    // const name = document.getElementById("name").value;
    // const email = document.getElementById("email").value;

    // console.log(name, email);

});