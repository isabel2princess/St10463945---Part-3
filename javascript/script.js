// =======================================
// ZIQHENYE FOUNDATION JAVASCRIPT
// =======================================

// =======================================
// ENQUIRY FORM VALIDATION
// =======================================

const enquiryForm =
document.getElementById("enquiryForm");

if (enquiryForm) {

    enquiryForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let fullname =
        document.getElementById("fullname").value.trim();

        let email =
        document.getElementById("email").value.trim();

        let phone =
        document.getElementById("phone").value.trim();

        let enquiryType =
        document.getElementById("enquiryType").value;

        let message =
        document.getElementById("message").value.trim();

        // Name Validation

        if (fullname.length < 3) {

            alert(
            "Please enter a valid full name."
            );

            return;
        }

        // Email Validation

        if (!email.includes("@")) {

            alert(
            "Please enter a valid email address."
            );

            return;
        }

        // Phone Validation

        if (phone.length < 10) {

            alert(
            "Phone number must contain at least 10 digits."
            );

            return;
        }

        // Enquiry Type Validation

        if (enquiryType === "") {

            alert(
            "Please select an enquiry type."
            );

            return;
        }

        // Message Validation

        if (message.length < 10) {

            alert(
            "Please enter a detailed message."
            );

            return;
        }

        // Success Pop-up

        alert(
        "Thank you, " +
        fullname +
        "! Your enquiry has been submitted successfully. We will contact you soon."
        );

        // Success Message on Page

        const response =
        document.getElementById("response");

        if (response) {

            response.innerHTML =
            "✓ Thank you! Your enquiry has been submitted successfully.";

            response.style.color =
            "green";

            response.style.fontWeight =
            "bold";

            response.style.marginTop =
            "20px";

        }

        // Clear Form

        enquiryForm.reset();

    });

}

// =======================================
// SERVICES PAGE SEARCH FUNCTION
// =======================================

function searchServices() {

    let input =
    document.getElementById("searchInput");

    if (!input) {
        return;
    }

    let filter =
    input.value.toLowerCase();

    let services =
    document.getElementsByClassName(
    "service-section"
    );

    for (let i = 0; i < services.length; i++) {

        let text =
        services[i].innerText.toLowerCase();

        if (text.includes(filter)) {

            services[i].style.display =
            "block";

        }

        else {

            services[i].style.display =
            "none";

        }

    }

}

// =======================================
// PAGE LOADED MESSAGE
// =======================================

window.onload = function() {

    console.log(
    "ZIQHENYE FOUNDATION website loaded successfully."
    );

};
// =======================================
// FAQ ACCORDION
// =======================================

const accordions =
document.querySelectorAll(".accordion");

accordions.forEach(function(item){

item.addEventListener("click", function(){

this.classList.toggle("active");

let panel =
this.nextElementSibling;

if(panel.style.maxHeight){

panel.style.maxHeight = null;

}

else{

panel.style.maxHeight =
panel.scrollHeight + "px";

}

});

});