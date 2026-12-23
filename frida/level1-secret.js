// UnCrackable Level 1: print the secret while the app runs.
// sg.vantagepoint.a.a.a(key, data) is the app's own AES decrypt function.
// Run with the app open:  frida -U Uncrackable1 -l frida/level1-secret.js
// then type anything and press Verify.
Java.perform(function () {
    var Text = Java.use("java.lang.String");
    var Target = Java.use("sg.vantagepoint.a.a");

    Target.a.implementation = function (first, second) {
        var result = this.a(first, second);   // let the app decrypt
        console.log(Text.$new(result));       // the decrypted secret
        return result;                        // app behaves as before
    };
});
