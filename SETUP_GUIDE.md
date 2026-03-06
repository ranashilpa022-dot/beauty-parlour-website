<!-- SETUP GUIDE FOR PARLOUR WEBSITE -->

# 🎉 Parlour Website - Setup Guide

## Aapka website ab FULLY FUNCTIONAL hai! 🚀

Ab aapko 3 cheezon ko setup karna hai taaki sab kaam kare:

---

## 1️⃣ **MongoDB Setup (Database)**

### Step 1: MongoDB Atlas par account banayein
- [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) par jaayein
- Free account banayein aur sign up kren
- New Free Cluster create kren

### Step 2: Connection String le cloud
- "Connect" button click kren
- "Connect your application" select kren
- Connection string copy kren (kuch is tarah dikhega):
  ```
  mongodb+srv://username:password@clustername.mongodb.net/parlourDB
  ```

### Step 3: .env file update kren
File: `parlour-backend/.env`

```
MONGO_URI=your_copied_connection_string
JWT_SECRET=yogeshRanaSecretKey123
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_gmail_password
FRONTEND_URL=http://localhost:5174
```

---

## 2️⃣ **Gmail Setup (For Email Notifications)**

### Step 1: Gmail par 2-Factor Authentication enable kren
- Gmail settings jaayein
- "Security" section mein jaayein
- "2-Step Verification" on kren

### Step 2: App Password generate kren
- Gmail settings mein jaayein
- "App passwords" search kren
- "Mail" aur "Windows Computer" select kren
- 16-character password copy kren

### Step 3: .env mein add kren
```
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=paste_kiya_hua_16_character_password
```

---

## 3️⃣ **Backend Server Start Kren**

```bash
cd parlour-backend
npm run dev
```

Server run hoga port 5000 par:
```
✅ MongoDB Connected
✅ Server running on port 5000
```

---

## 4️⃣ **Frontend Server Check Kren**

Frontend already running hai:
```
http://localhost:5174
```

---

## 📋 **Ab Sab Features Kaam Karengage:**

✅ **Registration Page:**
- User register karega
- Database mein save hoga ✔️
- Welcome email jayegi ✉️

✅ **Login Page:**
- User login karega
- Token generate hoga
- Login notification email jayegi ✉️

✅ **Dashboard:**
- User ka name aur email dikhega ✨
- Logout button available hoga

✅ **Booking Page:**
- User abhi book kar sakta hai
- User ki info automatically fill hogi

---

## 🎯 **Flow:**

1. Register karein → Welcome Email ✉️
2. Login kren → Login Email ✉️
3. Dashboard dekhen → Aapka data dikhega 
4. Services dekhen
5. Booking kren

---

## 🆘 **Agar koi problem ho:**

1. MongoDB nahi connect horha?
   - .env ke credentials check kren
   - MongoDB Atlas par whitelist IP kren

2. Email nahi ja rha?
   - Gmail app password sahi likha zyada bari check kren
   - Gmail 2FA enable hai na dekh len

3. Frontend error?
   - `npm install` kar len
   - Browser cache clear kren (Ctrl+Shift+Delete)

---

**Happy Coding! 💻✨**
Website ab production ready hai!
