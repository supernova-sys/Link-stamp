
var input = document.getElementById("url");
var canvas = document.getElementById("qr");
var emptyBox = document.getElementById("empty");
var caption = document.getElementById("caption");
var message = document.getElementById("msg");
var saveButton = document.getElementById("save");

var context = canvas.getContext("2d");

var qrColor = "#14120f";
var dotShape = "square";
var currentText = "";
var catMode = false;
var catNumber = 0;

// preparing pics

var catImages = [];

for (var i = 0; i < window.CATS.length; i++) {
    var catImage = new Image();

    catImage.onload = function () {
        if (catMode && currentText !== "") {
            updateQRCode(false);
        }
    };

    catImage.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(window.CATS[i]);

    catImages.push(catImage);
}

// drawing the selected cat in QR code

function drawCat() {
    var catImage = catImages[catNumber];

    if (!catImage || !catImage.complete || !catImage.naturalWidth) {
        return;
    }

    var canvasSize = canvas.width;
    var whiteBoxSize = canvasSize * 0.25;
    var whiteBoxPosition = (canvasSize - whiteBoxSize) / 2;

    // white box behind the cat
    context.fillStyle = "#ffffff";
    context.beginPath();

    if (context.roundRect) {
        context.roundRect(
            whiteBoxPosition,
            whiteBoxPosition,
            whiteBoxSize,
            whiteBoxSize,
            whiteBoxSize * 0.22
        );
    } else {
        context.rect(
            whiteBoxPosition,
            whiteBoxPosition,
            whiteBoxSize,
            whiteBoxSize
        );
    }

    context.fill();

    // cat inside the white box.
    var catSize = whiteBoxSize * 0.84;
    var catPosition = (canvasSize - catSize) / 2;

    context.drawImage(catImage, catPosition, catPosition, catSize, catSize);
}


function prepareAddress(address) {
    address = address.trim();

    if (address === "") {
        return "";
    }

    if (/^[a-z][a-z0-9+.-]*:\/\//i.test(address)) {
        return address;
    }

    return "https://" + address;
}

function isValidAddress(address) {
    try {
        var addressDetails = new URL(address);

        if (addressDetails.hostname.indexOf(".") > 0 ||
            addressDetails.hostname === "localhost") {
            return true;
        }

        return false;
    } catch (error) {
        return false;
    }
}
// 6. Drawing on canvas

function drawQRCode(address) {
    var errorCorrection = "M";

    if (catMode) {
        errorCorrection = "H";
    }

    var qr = qrcode(0, errorCorrection);
    qr.addData(address);
    qr.make();

    var numberOfDots = qr.getModuleCount();
    var emptySpace = 4;
    var canvasSize = canvas.width;
    var dotSize = canvasSize / (numberOfDots + emptySpace * 2);

    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvasSize, canvasSize);

    context.fillStyle = qrColor;

    for (var row = 0; row < numberOfDots; row++) {

        for (var column = 0; column < numberOfDots; column++) {

            if (qr.isDark(row, column) === false) {
                continue;
            }

            var x = (column + emptySpace) * dotSize;
            var y = (row + emptySpace) * dotSize;

            if (dotShape === "round") {
                context.beginPath();

                var cornerSize = dotSize * 0.4;

                if (context.roundRect) {
                    context.roundRect(x, y, dotSize, dotSize, cornerSize);
                } else {
                    context.rect(x, y, dotSize, dotSize);
                }

                context.fill();
            } else {
                context.fillRect(x, y, dotSize + 0.6, dotSize + 0.6);
            }
        }
    }

    if (catMode) {
        drawCat();
    }
}

// Updating

function updateQRCode(playAnimation) {
    var address = prepareAddress(input.value);

    currentText = address;
    message.textContent = "";

    // empty preview
    if (address === "") {
        canvas.hidden = true;
        emptyBox.hidden = false;
        caption.textContent = "";
        saveButton.disabled = true;
        return;
    }

    if (isValidAddress(address) === false) {
        canvas.hidden = true;
        emptyBox.hidden = false;
        caption.textContent = "";
        saveButton.disabled = true;
        message.textContent = "That does not look like a web address yet. Try something like example.com.";
        return;
    }

    // too long address
    if (address.length > 1000) {
        message.textContent = "That link is too long for a QR code. Shorten it first.";
        saveButton.disabled = true;
        return;
    }

    drawQRCode(address);

    canvas.hidden = false;
    emptyBox.hidden = true;

    // address below the QR code 
    caption.textContent = address.replace(/^https?:\/\//i, "");

    saveButton.disabled = false;

    // animation on change
    if (playAnimation) {
        canvas.classList.remove("pop");

        void canvas.offsetWidth;

        canvas.classList.add("pop");
    }
}

// updating on every letter typed
input.addEventListener("input", function () {
    updateQRCode(false);
});

// colour
var colorButtons = document.querySelectorAll(".swatch");

for (var i = 0; i < colorButtons.length; i++) {
    colorButtons[i].addEventListener("click", function () {

        for (var j = 0; j < colorButtons.length; j++) {
            colorButtons[j].classList.remove("is-on");
        }

        this.classList.add("is-on");

        qrColor = this.getAttribute("data-color");
        updateQRCode(true);
    });
}

// dot shape

var shapeButtons = document.querySelectorAll("#shapes button");

for (var i = 0; i < shapeButtons.length; i++) {
    shapeButtons[i].addEventListener("click", function () {

        for (var j = 0; j < shapeButtons.length; j++) {
            shapeButtons[j].classList.remove("is-on");
            shapeButtons[j].setAttribute("aria-pressed", "false");
        }

        this.classList.add("is-on");
        this.setAttribute("aria-pressed", "true");

        dotShape = this.getAttribute("data-shape");

        updateQRCode(true);
    });
}


// 2 cats above

var peekA = document.getElementById("peekA");
var peekB = document.getElementById("peekB");

var peekElements = [peekA, peekB];

function makeImageAddress(svgText) {
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgText);
}

for (var i = 0; i < window.PEEK_CATS.length; i++) {
    var cat = window.PEEK_CATS[i];
    var peekImage = peekElements[i];

    var closedEyesImage = makeImageAddress(cat.closed);
    var openEyesImage = makeImageAddress(cat.open);

    var preloadImage = new Image();
    preloadImage.src = openEyesImage;

    peekImage.src = closedEyesImage;

    peekImage.addEventListener("pointerenter", function () {
        var number = peekElements.indexOf(this);
        this.src = makeImageAddress(window.PEEK_CATS[number].open);
    });


    peekImage.addEventListener("pointerleave", function () {
        var number = peekElements.indexOf(this);
        this.src = makeImageAddress(window.PEEK_CATS[number].closed);
    });
}

// cat in empty preview of cat mode
var emptyCat = document.getElementById("emptyCat");

if (window.CATS[4]) {
    emptyCat.src = makeImageAddress(window.CATS[4]);
}

//  cat decorations


function updateCatDecorations() {
    if (catMode) {
        document.body.classList.add("cats");
        peekA.hidden = false;
        peekB.hidden = false;
        emptyCat.hidden = false;
    } else {
        document.body.classList.remove("cats");
        peekA.hidden = true;
        peekB.hidden = true;
        emptyCat.hidden = true;
    }
}

// .

function chooseRandomCat() {
    if (catImages.length < 2) {
        return 0;
    }

    var newNumber = catNumber;

    while (newNumber === catNumber) {
        newNumber = Math.floor(Math.random() * catImages.length);
    }

    return newNumber;
}

//mode

var catToggle = document.getElementById("catToggle");
var catNext = document.getElementById("catNext");

catToggle.addEventListener("click", function () {
    catMode = !catMode;

    if (catMode) {
        catNumber = chooseRandomCat();
    }

    catToggle.setAttribute("aria-pressed", catMode);

    if (catMode) {
        catToggle.textContent = "Cat mode: on";
        catNext.hidden = false;
    } else {
        catToggle.textContent = "Cat mode: off";
        catNext.hidden = true;
    }

    updateCatDecorations();
    updateQRCode(true);
});

// another cat button
catNext.addEventListener("click", function () {
    catNumber = chooseRandomCat();

    updateCatDecorations();
    updateQRCode(true);
});

// download

saveButton.addEventListener("click", function () {
    var downloadLink = document.createElement("a");

    var fileName = currentText.replace(/^https?:\/\//i, "");
    fileName = fileName.replace(/[^a-z0-9]+/gi, "-");
    fileName = fileName.replace(/^-|-$/g, "");
    fileName = fileName.slice(0, 40);

    if (fileName === "") {
        fileName = "qr";
    }

    downloadLink.download = "qr-" + fileName + ".png";
    downloadLink.href = canvas.toDataURL("image/png");

    downloadLink.click();
});
