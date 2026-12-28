let isLoggedIn = true;
let userRole = "Editor";

if (isLoggedIn) {
    if (userRole === "Admin") {
        console.log("Welcome Admin! You have full access.");
    } else if (userRole === "Editor") {
        console.log("Welcome Editor! You can edit content.");
    } else {
        console.log("Welcome! You have limited access.");
    }
} else {
    console.log("Please log in.");
}