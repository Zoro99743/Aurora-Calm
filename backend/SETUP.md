# MongoDB Atlas Setup Guide

## Step 1: Verify Database User

1. Go to [MongoDB Atlas](https://cloud.mongodb.com/)
2. Navigate to **Database Access** (left sidebar)
3. Find your user: `bnsanjayxrmhs_db_user`
4. Click **Edit** → **Edit Password**
5. **Reset the password** and copy the new password
6. Make sure user has **Atlas admin** or **Read and write to any database** role

## Step 2: Whitelist IP Address

1. Go to **Network Access** (left sidebar)
2. Click **Add IP Address**
3. For development, click **"Allow Access from Anywhere"** (0.0.0.0/0)
   - ⚠️ For production, use specific IPs only
4. Click **Confirm**

## Step 3: Update Connection String

1. Open `backend/.env` file
2. Update the `MONGO_URI` line with your new password:
   ```
   MONGO_URI=mongodb+srv://bnsanjayxrmhs_db_user:YOUR_NEW_PASSWORD@cluster0.rgame2t.mongodb.net/meditation_app?retryWrites=true&w=majority&appName=Cluster0
   ```
3. **Important**: If password has special characters, they may need URL encoding:
   - `@` → `%40`
   - `#` → `%23`
   - `$` → `%24`
   - `%` → `%25`
   - `&` → `%26`

## Step 4: Test Connection

Run the test script:
```bash
cd backend
node test-connection.js
```

If successful, you'll see: `✅ MongoDB connected successfully!`

## Step 5: Start Server

```bash
npm run dev
```

## Alternative: Get Fresh Connection String

1. Go to **Clusters** → Click **Connect**
2. Select **"Connect your application"**
3. Copy the connection string
4. Replace `<password>` with your actual password
5. Replace `<dbname>` with `meditation_app`
6. Update `MONGO_URI` in `.env`

## Troubleshooting

### "authentication failed"
- Password in `.env` doesn't match Atlas
- User doesn't exist or was deleted
- **Solution**: Reset password in Atlas and update `.env`

### "ENOTFOUND" or network errors
- IP not whitelisted
- Cluster is paused
- **Solution**: Whitelist IP in Network Access

### Connection timeout
- Internet connection issue
- Atlas cluster is down
- **Solution**: Check Atlas dashboard for cluster status

