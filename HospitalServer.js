const express = require("express");

let users = [
    {
        name : "Avi Sinha",
        Kidneys : [
            { healthy : false },
            { healthy : true }
        ]
    },
    {
        name : "Yash Anand",
        Kidneys : [
            { healthy : true },
            { healthy : true }
        ]
    }
];

function logWithTime(message) {
    const now = new Date();
    const formatted = now.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }); 
    console.log(`[${formatted}] ${message}`);
}

const app = express();
app.use(express.json());
const PORT = 3004;


//Get info of all your Kidneys
app.get("/", (req, res) => {
    const u = req.query.u;
    let userKidneys = users[u].Kidneys;
    let noOfKidneys = userKidneys.length;
    let noOfHealthyKidneys = 0;

    for(let i = 0; i < noOfKidneys; i++) {
        if(userKidneys[i].healthy === true) noOfHealthyKidneys++;
    }

    let noOfUnhealthyKidneys = noOfKidneys - noOfHealthyKidneys;
    res.json({
        noOfKidneys,
        noOfHealthyKidneys,
        noOfUnhealthyKidneys
    });

    logWithTime("GET request resolved");
});


//Add Kidneys with preferred health_status
app.post("/", (req, res) => {   
    const u = req.body.u;
    const health = req.body.health;

    users[u].Kidneys.push({ healthy: health });

    res.json({
        message : "Kidney successfully added",
        User : users[u]
    });

    logWithTime("POST request resolved");
});


//Make all kidneys healthy!
app.put("/", (req, res) => {
    let u = req.body.u;
    for(let i = 0; i < users[u].Kidneys.length; i++) {
        users[u].Kidneys[i].healthy = true;
    }

    res.json({
        message : "Each kidney fixed",
        user : users[u],
    })

    logWithTime("PUT request resolved");
})


// DELETE all unhealthy kidneys
app.delete("/", (req, res) => {
    const u = req.body.u;

    // keep only healthy kidneys
    const newKidneys = users[u].Kidneys.filter(k => k.healthy);

    if (users[u].Kidneys.length === newKidneys.length) {
        return res.status(411).json({ message: "No unhealthy kidneys found" });
    }

    users[u].Kidneys = newKidneys;

    res.json({
        message: "Unhealthy kidneys removed",
        user: users[u]
    });

    logWithTime("DELETE request resolved");
});




//Listen
app.listen(PORT, () => {
    logWithTime(`Listening to PORT ${PORT}`);
});
