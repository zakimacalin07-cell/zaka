document.getElementById("myForm").addEventListener("submit", function (e) {

    let fname = document.getElementById("fname").value;
    let lname = document.getElementById("lname").value;
    let email = document.getElementsByName("email")[0].value;

    if (fname === "" || lname === "" || email === "") {
    alert("Fadlan buuxi dhammaan meelaha bannaan!");
    e.preventDefault(); // jooji submit
} else {
    alert("Form-ka waa la gudbiyay ✅");
}

});

document.getElementById("myForm").addEventListener("submit", function (e) {
    e.preventDefault(); // jooji submit

    alert("Form-ka waa la gudbiyay ✅");
});