var mode_button = document.getElementById("mode_button");
var body = document.querySelector("body");
let current_mode = "dark";

mode_button.onclick = () => {
    if (current_mode == "dark") {
        body.style.backgroundColor = "rgb(211, 211, 211)";
        current_mode = "white"
    }
    else {
        body.style.backgroundColor = "rgb(0, 38, 38)";
        current_mode = "dark"

    }
}
