# Android reverse engineering: OWASP UnCrackable 1 and 2

A short learning project on the [OWASP MASTG crackmes](https://github.com/OWASP/mastg), practice apps made for this.
Tools: jadx, apktool, Ghidra, Frida, Android emulator.

## Level 1: find the secret the app accepts

I opened the APK in jadx and found where the input is checked. The secret was stored encrypted: a Base64 string, encrypted with AES, with the key next to it in hex. AES needs the key; Base64 is only encoding. I decrypted it in CyberChef.

On the emulator, pressing OK closed the app, because the emulator is rooted and the app checks for root. I used apktool to remove the line that closes the app, then rebuilt, re-signed and ran it.

### Same secret with Frida

[frida/level1-secret.js](frida/level1-secret.js) hooks the app's decrypt function while it runs and prints what it returns. No key or CyberChef needed: the app decrypts the secret itself when I press Verify.

## Level 2: the check moves to native code

This one was simpler. jadx showed that the Java code passes the input to a native library, so I opened `libfoo.so` in Ghidra. The code checks the length first, then compares the input to a plain string. Nothing was encrypted. The same root check was there, and I already knew how to patch it.
