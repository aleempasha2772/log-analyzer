# Quick Start Guide

## 🚀 5-Minute Setup

### 1. Verify Installation
```bash
cd /Users/aleempasha/Documents/project/log\ analyzer
npm --version   # Should be 9.0+
node --version  # Should be 16.0+
```

### 2. Start Development Server
```bash
npm run dev
# Output: Local: http://localhost:5173/
```

### 3. Open in Browser
Navigate to `http://localhost:5173/` - you should see the welcome screen

### 4. Try Upload Feature
1. Click "Upload Log File" button
2. Drag-drop a `.log` or `.txt` file, or click to browse
3. Wait for parsing (Web Worker handles large files)
4. See logs appear in the dashboard

### 5. Explore Features
- **Log Trace Tab**: Filter by user, search logs, sort by column
- **Statistics Tab**: View metrics and charts

---

## 📝 Sample Log File

Create a test file to upload:

```log
2024-01-15T10:30:45.123Z [DEBUG] user123 API call /api/users
2024-01-15T10:30:46.124Z [INFO] user456 Request received
2024-01-15T10:30:47.125Z [WARNING] user123 Connection timeout
2024-01-15T10:30:48.126Z [ERROR] user789 Database error: connection refused
2024-01-15T10:30:49.127Z [INFO] user123 Process completed successfully
2024-01-15T10:30:50.128Z [DEBUG] user456 Debug info: status=200
2024-01-15T10:30:51.129Z [ERROR] user123 Failed to connect to API
2024-01-15T10:30:52.130Z [WARNING] user456 High memory usage detected
```

Save as `sample.log` and upload to test

---

## 🛠️ Development Commands

```bash
# Development
npm run dev         # Start dev server with HMR

# Building
npm run build       # Production build
npm run preview     # Preview production locally

# Code Quality
npm run lint        # Check for errors
npm run format      # Auto-format code

# Testing (when tests are added)
npm run test        # Run unit tests
npm run test:e2e    # Run E2E tests
```

---

## 📂 Key Files to Know

| File | Purpose |
|------|---------|
| `src/App.tsx` | Main component, layout |
| `src/stores/logStore.ts` | State management |
| `src/services/logService.ts` | Log parsing logic |
| `src/features/*` | Feature modules |
| `vite.config.ts` | Build configuration |
| `tailwind.config.js` | Styling |

---

## 🐛 Common Issues

### Dev Server not starting?
```bash
# Kill any process on port 5173
lsof -ti:5173 | xargs kill -9
npm run dev
```

### Styles not loading?
- Clear browser cache (Cmd+Shift+Delete)
- Restart dev server

### Can't find module errors?
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

---

## 📖 Next Steps

1. **Understand the architecture**
   - Read [IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md)
   - Review [README.md](./README.md)

2. **Explore the code**
   - Start with `src/App.tsx`
   - Check out `src/stores/logStore.ts`
   - Review `src/services/logService.ts`

3. **Try modifications**
   - Change colors in `src/index.css`
   - Add a new chart component
   - Create a new filter type

4. **Build features**
   - Add real-time updates
   - Implement anomaly detection
   - Create custom dashboards

---

## 💡 Tips

- **Fast development**: Changes auto-reload (HMR)
- **View warnings**: Check browser console (F12)
- **Network debugging**: DevTools Network tab
- **Performance**: DevTools Lighthouse tab
- **Component tree**: React DevTools extension

---

## 📞 Need Help?

Check the documentation:
- `README.md` - Full project overview
- `IMPLEMENTATION_GUIDE.md` - Architecture details
- Code comments in `src/` directory

---

**Happy coding! 🚀**
