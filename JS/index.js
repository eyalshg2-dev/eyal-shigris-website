function validateForm() {
    var form = document.getElementById("myForm");

    form.addEventListener("submit", function(event) {

        var firstName = document.getElementById("firstName").value.trim();
        var lastName = document.getElementById("lastName").value.trim();

        if (firstName === "") {
            alert("First name is required!");
            event.preventDefault();
            return;
        }

        if (lastName === ""){
            alert("Last name is required!");
            event.preventDefault();
            return;
        }

        if (firstName.length < 2) {
            alert("First name must be equal or longer than 2 letters");
            event.preventDefault();
            return;
        }

        if (lastName.length < 2) {
            alert("Last name must be equal or longer than 2 letters");
            event.preventDefault();
            return;
        }

        var email = document.getElementById("email").value.trim();
        var atpos = email.indexOf("@");
        var dotpos = email.lastIndexOf(".");

        if (email === ""){
            alert("Email is required!");
            event.preventDefault();
            return;
        }
    
        if (atpos < 1 || dotpos < atpos + 2 || dotpos + 2 >= email.length) {
            alert("Not a valid email address");
            event.preventDefault();
            return false;
        }

        var phoneNum = document.getElementById("phoneNum").value.trim();

        if (phoneNum === ""){
            alert("Phone number is required!");
            event.preventDefault();
            return;
        }

        if (phoneNum.length != 10 || isNaN(phoneNum)) {
            alert("Incorrect phone number!");
            event.preventDefault();
            return;
        }

        var message = document.getElementById("message").value.trim();

        if (message === "") {
            alert("Please write down your message!");
            event.preventDefault();
            return;
        }

        if (message.length < 10) {
            alert("Message must be atleast 10 characters long!");
            event.preventDefault();
            return;
        }
    });
}

validateForm();
