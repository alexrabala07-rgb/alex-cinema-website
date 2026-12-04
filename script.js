
/*ALEX RABALA - CINEMA PORTFOLIO JAVASCRIPT*/


/*1. SCROLL REVEAL ANIMATION*/

// Select elements that should animate
const revealElements = document.querySelectorAll(".reveal");

// Check whether the browser supports Intersection Observer
if ("IntersectionObserver" in window) {

    // Create an observer to detect when elements enter the screen
    const revealObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach((entry) => {

            // Check if the element is visible
            if (entry.isIntersecting) {

                // Add active class to trigger CSS animation
                entry.target.classList.add("active");

                // Stop observing after the animation
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    // Observe every element with the reveal class
    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });

} else {

    // Fallback for browsers without Intersection Observer
    revealElements.forEach((element) => {
        element.classList.add("active");
    });

}


/*2. MOVIE RECOMMENDATION FORM */

// Select the recommendation form
const recommendationForm = document.getElementById("recommendation-form");

// Check whether the form exists
if (recommendationForm) {

    // Listen for form submission
    recommendationForm.addEventListener("submit", function(event) {

        // Prevent the browser from refreshing the page
        event.preventDefault();

        // Collect movie information
        const movie = document.getElementById("movie-name").value.trim();

        const genre = document.getElementById("genre").value;

        const year = document.getElementById("release-year").value;

        const reason = document.getElementById("reason").value.trim();


        // Collect visitor information
        const name = document.getElementById("visitor-name").value.trim();

        const email = document.getElementById("visitor-email").value.trim();

        const comment = document.getElementById("comment").value.trim();


        // Prepare email subject
        const subject = encodeURIComponent(
            "New Movie Recommendation: " + movie
        );


        // Prepare email message
        const body = encodeURIComponent(

            `MOVIE RECOMMENDATION

Movie / Series: ${movie}
Genre: ${genre}
Release Year: ${year || "Not specified"}

WHY I RECOMMEND IT:
${reason}


VISITOR DETAILS

Name: ${name}
Email: ${email}

ADDITIONAL COMMENT:
${comment || "None"}`

        );


        // Construct the email address
        const emailAddress = "alexrabala07@gmail.com";


        // Open the visitor's default email application
        window.location.href =
            `mailto:${emailAddress}?subject=${subject}&body=${body}`;

    });

}
