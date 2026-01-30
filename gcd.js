function gcd(_a, _b) {
    let a = _a, b = _b, r, q
    while (r != 0) {
        r = a % b;
        q = Math.floor(a / b);

        console.log(a,b,r,q);
        
        if (r != 0) {
            a = b
            b = r
        }
    }

    return b
}


console.log(gcd(18, 12));
