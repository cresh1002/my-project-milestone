const showButton = document.querySelector('#ProjectMilestone');
const message = document.querySelector('#projectmilestone');

showButton.addEventListener("click", function() {
    console.log("Button clicked!");
    message.hidden = false;
})