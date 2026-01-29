# 🚀 Quick Fix for MongoDB Authentication Error

## The Problem
Your MongoDB password in `.env` doesn't match what's in MongoDB Atlas.

## The Solution (3 Steps - 5 minutes)

### Step 1: Reset Password in MongoDB Atlas (2 min)
1. Go to: https://cloud.mongodb.com/
2. Click **"Database Access"** (left sidebar)
3. Find user: **`bnsanjayxrmhs_db_user`**
4. Click the **pencil icon** (Edit)
5. Click **"Edit Password"**
6. Enter a new password (e.g., `Meditation2024!`)
7. Click **"Update User"**
8. **COPY THE PASSWORD** you just set

### Step 2: Whitelist Your IP (1 min)
1. Click **"Network Access"** (left sidebar)
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (button at bottom)
4. Click **"Confirm"**

### Step 3: Update .env File (2 min)

**Option A: Use the script (Easiest)**
```bash
cd backend
node update-password.js
```
Enter your new password when prompted.

**Option B: Manual Update**
1. Open `backend/.env` in a text editor
2. Find this line:
   ```
   MONGO_URI=mongodb+srv://bnsanjayxrmhs_db_user:Dark13102006@cluster0.rgame2t.mongodb.net/meditation_app?retryWrites=true&w=majority&appName=Cluster0
   ```
3. Replace `Dark13102006` with your NEW password
4. If password has special characters, they may need encoding:
   - `@` → `%40`
   - `#` → `%23`
   - `$` → `%24`
   - `%` → `%25`
   - `&` → `%26`
5. Save the file

### Step 4: Verify It Works
```bash
cd backend
node verify-setup.js
```

You should see: `✅ MongoDB connected successfully!`

### Step 5: Start Your Server
```bash
npm run dev
```

---

## Still Having Issues?

### Error: "authentication failed"
- Password in `.env` doesn't match Atlas → Reset password in Atlas and update `.env`
- User was deleted → Create new user in Database Access

### Error: "ENOTFOUND" or network error
- IP not whitelisted → Add IP in Network Access
- Cluster is paused → Check Atlas dashboard

### Password has special characters
- Use the `update-password.js` script (it auto-encodes)
- Or manually URL-encode: `@` = `%40`, `#` = `%23`, etc.

---

## Need Help?
Check `SETUP.md` for detailed instructions.

