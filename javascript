<!DOCTYPE html>
<html>
<head>
    <title>Async/Await Example</title>
</head>
<body>
    <h2>Understanding async/await</h2>

    <p id="output"></p>

    <script>
        // A fake long calculation using a Promise
        function doCalculation() {
            return new Promise((resolve) => {
                setTimeout(() => {
                    resolve("Calculation finished!");
                }, 2000); // 2 second delay
            });
        }

        // Using async/await to make the order correct
        async function startActivity() {
            document.getElementById("output").innerHTML += "Starting...<br>";

            // WAIT for the calculation to finish
            let result = await doCalculation();

            document.getElementById("output").innerHTML += result + "<br>";
            document.getElementById("output").innerHTML += "Printing after calculation is done!<br>";
        }

        startActivity();
    </script>
</body>
</html>
