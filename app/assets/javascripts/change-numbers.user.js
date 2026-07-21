(function() {

    function changeValue(noOfZeros, extraZeros) {

        setInterval(function () {  
            var selectedZero = Math.floor(Math.random() * noOfZeros);
      
            if (extraZeros[selectedZero].classList.contains("extra-zero--hide")) {
                extraZeros[selectedZero].classList.remove("extra-zero--hide");
            }
            else {
                extraZeros[selectedZero].classList.add("extra-zero--hide");
            }
        }, 2000);
    }
    
    function changeCharacters(noOfChars, swapChars) {
        
        setInterval(function () {  
            var selectedChar = Math.floor(Math.random() * noOfChars);
            var swapChar;

            switch (swapChars[selectedChar].innerText) {
                case "B":
                    swapChar = "8";
                    break;
                case "8":
                    swapChar = "B";
                    break;
                case "S":
                    swapChar = "5";
                    break;
                case "5":
                    swapChar = "S";
                    break;
                case "E":
                    swapChar = "3";
                    break;
                case "3":
                    swapChar = "E";
                    break;
                default:
                    swapChar = swapChars[selectedChar].innerText;
              }

              swapChars[selectedChar].innerText = swapChar;
        }, 1000);
    }

    window.onload = function () {
        var extraZeros = document.getElementsByClassName("extra-zero");
        var noOfZeros = extraZeros.length;
    
        changeValue(noOfZeros, extraZeros);

        var swapChars = document.getElementsByClassName("swap-char");
        var noOfChars = swapChars.length;
    
        changeCharacters(noOfChars, swapChars);

    };

})();
