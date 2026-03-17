//convert formdata to object
const form = document.getElementById("myForm");

form.addEventListener("submit", function(e){
    e.preventDefault();

    const formData = new FormData(form);

    const obj = Object.fromEntries(formData);

    console.log(obj);
});