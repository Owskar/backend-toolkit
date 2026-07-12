const { success, error } = require("../src/response");

console.log(
    success(
        { name: "Owskar" },
        "User fetched"
    )
);

console.log(
    error(
        "Invalid credentials",
        401
    )
);