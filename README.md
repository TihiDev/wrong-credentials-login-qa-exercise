# Helytelen bejelentkezés QA Automation

## 📌 Projekt áttekintés

Ez a projekt a **Automation Exercise** weboldalának ([http://automationexercise.com](http://automationexercise.com)) **QA automatizált tesztjét** mutatja be a **helytelen felhasználói bejelentkezés** esetére.  

A teszt célja, hogy ellenőrizze, hogy a rendszer **helyesen kezelje az érvénytelen email / jelszó párosokat**, és megfelelő hibaüzenetet jelenítsen meg.

---

## 🧰 Használt technológiák

- **Playwright**: böngésző automatizálás  
- **Node.js**: futtatókörnyezet  
- **JavaScript (ES6+)**: teszt scripting  
- **VSCode**: fejlesztői környezet  
- **Git & GitHub**: verziókezelés  

---

## 🚀 Teszt folyamat

1. **Böngésző indítása** és megnyitása: `http://automationexercise.com`  
2. Ellenőrizd, hogy a **főoldal látható**  
3. Navigálj a **Signup / Login** oldalra  
4. Ellenőrizd, hogy a **Login to your account** szekció megjelenik  
5. Töltsd ki **helytelen email címmel és jelszóval**  
6. Kattints a **Login** gombra  
7. Ellenőrizd, hogy a hibaüzenet **“Your email or password is incorrect!”** látható  

---
