# Send & Receive (Code-based) Website

## Ye kya hai?
Ek website jisme 2 sections hain:
- **Sender:** message likho, submit karo, 2-digit code milega
- **Receiver:** wo code daalo, message mil jayega

Message bhejne ke **2.5 minute baad khud-ba-khud delete** ho jata hai — chahe receiver ne padha ho
ya nahi. Uske andar receiver jitni baar chahe utni baar wahi code daal ke message dekh sakta hai.

## Kaise chalayein

1. Node.js install karo (agar pehle se nahi hai) → https://nodejs.org

2. Terminal me project folder me jao:
   ```
   cd send-receive
   ```

3. Dependencies install karo:
   ```
   npm install
   ```

4. Server start karo:
   ```
   npm start
   ```

5. Browser me kholo:
   ```
   http://localhost:3000
   ```

## Class me kaise use karein

- Sender apna message likhega aur "Send" dabayega → usko ek 2-digit code milega (jaise `07`).
- Sender wo code doosre student ko bolega/dikhayega.
- Receiver "Receiver" tab pe jaake wahi code daalega → message mil jayega.

⚠️ Important: Sender aur Receiver dono ko **same website (same server)** access karna hoga —
matlab agar aap apne laptop pe chala rahe ho, to doosre students bhi usi WiFi network se
`http://<aapka-laptop-ka-IP>:3000` pe access karenge (localhost sirf aapke apne computer pe chalega).

## Limitations (abhi ke liye)

- Sirf 100 unique codes hain (00-99) — ek time pe max 100 messages active ho sakte hain.
- Har message 2.5 minute ke baad khud delete ho jata hai, uske baad wo code dubara use ho sakta hai naye message ke liye.
- Agar time kam/zyada karna ho (jaise 2 minute ya 3 minute exact), to `server.js` file me
  `MESSAGE_LIFETIME_MS` line badal dena — waha comment me likha hai kaise.
- Agar zyada messages ya zyada users chahiye ho, to code ko 3-4 digit ka bhi bana sakte hain — bata dena.

## Poore class/school ke liye online available karna ho (sabki alag-alag device se)

Abhi ye sirf aapke computer pe (ya same WiFi network pe) chalega. Agar internet pe kahi se bhi
access karna ho (jaise ghar se bhi), to ise deploy karna padega kisi hosting service pe
(jaise Render, Railway, ya Vercel) — bata dena agar ye chahiye, main uska steps bhi bata dunga.
