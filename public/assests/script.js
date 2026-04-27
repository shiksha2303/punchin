/* ---------------- GLOBAL VARIABLES ---------------- */
let webcamStream = null;

/* ---------------- FACE LOGIN POPUP ---------------- */

// open popup and start webcam
function startFacePopup() {
    const popup = document.getElementById("faceLoginPopup");
    popup.style.display = "flex";
    startFaceCamera();
}

// close popup
function closeFacePopup() {
    const popup = document.getElementById("faceLoginPopup");
    popup.style.display = "none";
    stopFaceCamera();
}

/* ---------------- WEBCAM CONTROL ---------------- */

// Start webcam for faceVideo
function startFaceCamera() {
    const video = document.getElementById("faceVideo");
    if (!video) return;

    navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
            webcamStream = stream;
            video.srcObject = stream;
            video.play();
        })
        .catch(err => {
            alert("Camera access blocked!");
            console.error(err);
        });
}

function stopFaceCamera() {
    if (webcamStream) {
        webcamStream.getTracks().forEach(track => track.stop());
        webcamStream = null;
    }
}

/* ---------------- CAPTURE FACE IMAGE ---------------- */
function captureFaceImage() {
    return new Promise((resolve, reject) => {
        const video = document.getElementById("faceVideo");
        if (!video) return reject("Video not found!");

        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(video, 0, 0);

        resolve(canvas.toDataURL("image/png"));
    });
}

/* ---------------- FACE LOGIN ---------------- */

async function loginWithFace() {
    const email = document.getElementById("email").value;
    if (!email) return alert("Enter email first!");

    try {
        const faceImage = await captureFaceImage();
        stopFaceCamera();

        const res = await fetch("/api/facelogin", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, faceImage })
        });

        const data = await res.json();

        if (data.status === "success") {
            localStorage.setItem("user", email);
            window.location.href = data.redirect;
        } else {
            alert(data.message || "Face login failed");
        }
    } catch (err) {
        console.error(err);
        alert("Could not capture face.");
    }
}

/* ---------------- NORMAL LOGIN ---------------- */

async function loginUser() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (!email || !password) return alert("Enter email & password!");

    const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (data.status === "success") {
        localStorage.setItem("user", email);
        window.location.href = data.redirect;
    } else {
        alert("Invalid credentials!");
    }
}

/* ---------------- LOGOUT ---------------- */
function logout() {
    localStorage.clear();
    window.location.href = "/";
}
