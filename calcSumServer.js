const express = require("express");

function calcSum(n) {
    let s = 0;
    for(let i = 1; i <= n; i++) {
        s += i;
    }

    return s;
}

const app = express();
const PORT = 3003;

app.get('/', (req, res) => {
    let n = req.query.n;
    let ans = calcSum(n);
    res.send(ans);
    console.log(ans);
});


app.listen(PORT, () => {
    console.log(`Listening to PORT ${PORT}`);
})