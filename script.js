 function addText() {
            let detail = prompt("Enter text to add:");

            if (detail) {
                document.getElementById("text").innerHTML = detail;
            }
        }

        function updateText() {
            let newText = prompt("Enter new text:");

            if (newText) {
                document.getElementById("text").innerHTML = newText;
            }
        }

        function deleteText() {
            document.getElementById("text").innerHTML = "";
        }








