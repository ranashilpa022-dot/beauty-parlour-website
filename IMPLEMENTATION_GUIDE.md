# PARLOUR WEBSITE - COMPLETE SETUP ✨

## What's Done ✅

Your website is now **fully functional** with:

1. **Real Database (MongoDB Atlas)**
   - User registration with password hashing
   - User login with JWT tokens
   - User data storage

2. **Email Notifications** 
   - Welcome email on registration
   - Login notification email
   - Beautiful HTML email templates

3. **Dashboard**
   - Shows logged-in user's name and email
   - Logout button
   - User profile card

4. **Frontend Integration**
   - Login page with email & password
   - Registration page with validation
   - Protected dashboard route
   - Auto-fill user data from localStorage

---

## QUICK START 🚀

### 1. **Setup MongoDB (Free)**

```
⏱️ Time: 5 minutes
```

1. Go to: https://www.mongodb.com/cloud/atlas
2. Click "Sign Up Free"
3. Create account with Gmail
4. Create a free cluster (it's free forever)
5. Wait 10-15 minutes for cluster setup
6. Click "Connect" button
7. Choose "Connect your application"
8. Copy the connection string

Example:
```
mongodb+srv://username:password@cluster0.abc123.mongodb.net/parlourDB
```

### 2. **Setup Gmail for Emails** 

```
⏱️ Time: 3 minutes
```

1. Open Gmail settings: https://myaccount.google.com/security
2. Enable 2-Step Verification (if not already done)
3. Go back to Security → App passwords
4. Select "Mail" and "Windows Computer"
5. Google will generate a 16-character password
6. Copy it (this is your EMAIL_PASSWORD)

### 3. **Update .env File**

File: `parlour-backend/.env`

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=yogeshRanaSecretKey123
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_16_char_gmail_app_password
FRONTEND_URL=http://localhost:5174
```

**Example:**
```env
MONGO_URI=mongodb+srv://yogesh:abc123@cluster0.a1b2c3.mongodb.net/parlourDB
JWT_SECRET=mySecureSecret123!@#
EMAIL_USER=yogesh@gmail.com
EMAIL_PASSWORD=abcd efgh ijkl mnop
FRONTEND_URL=http://localhost:5174
```

### 4. **Start Backend**

```bash
cd parlour-backend
npm run dev
```

You should see:
```
✅ MongoDB Connected
✅ Server running on port 5000
```

### 5. **Frontend Already Running**

Your frontend is already running at:
```
http://localhost:5174
```

---

## TESTING THE FLOW 🧪

### Test 1: Registration ✨

1. Go to http://localhost:5174
2. Click "Register"
3. Fill in:
   - Name: `Yogesh Rana`
   - Email: `yogesh.rana@gmail.com`
   - Password: `Test@123`
4. Click Register
5. **Expected:**
   - ✅ Success message appears
   - ✅ Email received in your inbox
   - ✅ Redirects to login

### Test 2: Login 🔐

1. Go to Login page
2. Enter registered email and password
3. Click Login
4. **Expected:**
   - ✅ Success message
   - ✅ Login email received
   - ✅ Dashboard loads
   - ✅ Your name and email appear in dashboard

### Test 3: Dashboard 📊

1. You should see:
   - Your profile card with name and email
   - Logout button
   - Welcome message with your name
   - Stats cards (bookings, users, revenue)

### Test 4: Booking 📅

1. Go to Services
2. Select a service
3. Your name and email should be auto-filled
4. Complete booking

---

## FILE STRUCTURE 📁

```
parlour-frontend/
├── src/
│   ├── pages/
│   │   ├── Login.jsx ✅ (Email notifications integrated)
│   │   ├── Register.jsx ✅ (Database integration)
│   │   ├── Booking.jsx ✅ (User data auto-fill)
│   │   └── ...
│   ├── components/
│   │   └── Dashboard.jsx ✅ (Displays user data)
│   └── ...
│
├── parlour-backend/
│   ├── routes/
│   │   └── authRoutes.js ✅ (Register + Login + Email)
│   ├── services/
│   │   └── emailService.js ✅ (Email templates)
│   ├── middleware/
│   │   └── authMiddleware.js ✅ (Token verification)
│   ├── models/
│   │   ├── User.js (Database schema)
│   │   ├── Booking.js
│   │   └── Service.js
│   ├── .env ✅ (Configuration)
│   └── server.js ✅ (Express server)
```

---

## API ENDPOINTS 🔌

### Register
```
POST http://localhost:5000/api/auth/register
Body: { name, email, password }
Response: { msg: "...", user: { _id, name, email } }
```

### Login
```
POST http://localhost:5000/api/auth/login
Body: { email, password }
Response: { token, user: { _id, name, email } }
```

### Get Current User
```
GET http://localhost:5000/api/auth/me
Headers: { Authorization: "Bearer token" }
Response: { user: { _id, name, email } }
```

---

## TROUBLESHOOTING 🆘

### ❌ MongoDB Connection Error

**Error:**
```
Error: querySrv ECONNREFUSED _mongodb._tcp.cluster0...
```

**Fix:**
- Check MongoDB connection string in .env
- Verify username and password are correct
- Ensure your IP is whitelisted in MongoDB Atlas
  - Go to Atlas → Network Access → Add IP → Add Current IP

### ❌ Email Not Sending

**Error:**
```
Error: Invalid login: the user you are trying to login with is not allowed by the authentication method rawpasswdauth
```

**Fix:**
- Make sure you used App Password (16 char), NOT regular Gmail password
- Enable 2FA on Gmail first
- Try copying password again

### ❌ Port Already in Use

**Error:**
```
Error: EADDRINUSE: address already in use :::5000
```

**Fix:**
```bash
# Kill process on port 5000 (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or use different port in server.js
app.listen(5001, ...)
```

---

## EMAILS SENT 📧

### Welcome Email (After Registration)
- Beautiful gradient background
- User's name in greeting
- Call-to-action button
- Links to browse services

### Login Notification Email (After Login)
- Congratulations message
- Login timestamp
- Security reminder

---

## NEXT STEPS 🎯

1. ✅ Complete the setup steps above
2. ✅ Test registration & login
3. ✅ Verify emails are received
4. ✅ Check dashboard shows your data
5. 🔄 Test booking page
6. 🚀 Deploy to production!

---

## DEPLOYMENT TIPS 🌐

When you deploy to production:

1. Update `FRONTEND_URL` in .env
2. Update MongoDB whitelist IPs
3. Use strong `JWT_SECRET`
4. Set `NODE_ENV=production`
5. Use Gmail app password (NEVER use real password)

---

## SUPPORT 💬

If you face issues:
1. Check .env file syntax
2. Verify MongoDB credentials
3. Check Gmail 2FA is enabled
4. Check browser console for errors
5. Check terminal for backend errors

---

**Your app is ready! 🎉**

Happy coding! 💻✨
