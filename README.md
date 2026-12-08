# 🎓 Placement Management System (simple)
HTML + CSS + JavaScript, **Next.js** (frontend), **Express.js** (backend), **MongoDB** (database).

## Run in VS Code
1. File → Open Folder → select this `placement-system` folder
2. Make sure MongoDB is running (or put your Atlas link in `backend/.env` → `MONGO_URI`)
3. Terminal (Ctrl + `):
   npm run install-all     # once
   npm run seed            # once - creates demo admin, company and 12 jobs
   npm run dev             # starts backend (5000) + frontend (3000)
4. Open http://localhost:3000

## Demo logins (after `npm run seed`)
- Admin (placement cell): admin@college.com / admin123
- Company:                hr@techcorp.com / company123
- Student: click "Sign up" and choose "I am a Student"
