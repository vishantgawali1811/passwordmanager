# SecureVault - Password Manager

A beautiful and secure password manager built with React.js. Store, manage, and generate strong passwords with ease.

## Features

- 🔐 **Secure Password Storage** - Store passwords locally in your browser
- 🎨 **Beautiful UI** - Modern gradient design with smooth animations
- 🔑 **Password Generator** - Generate strong, customizable passwords
- 🔍 **Search Functionality** - Quickly find passwords by website or username
- 👁️ **Show/Hide Passwords** - Toggle password visibility
- 📋 **Copy to Clipboard** - One-click copy for passwords and usernames
- 💪 **Password Strength Indicator** - See how strong your passwords are
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- 💾 **Local Storage** - All data stored securely in your browser

## Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Build for Production

```bash
npm run build
```

## Usage

1. **Add a Password**: Fill in the website, username, and password fields. Use the password generator for strong passwords.
2. **View Passwords**: See all your saved passwords in the list below.
3. **Search**: Use the search box to filter passwords by website or username.
4. **Copy**: Click the copy icon to copy passwords or usernames to clipboard.
5. **Delete**: Click the trash icon to remove a password entry.

## Security Note

This password manager stores data in your browser's local storage. For production use, consider implementing:
- Encryption for stored passwords
- Master password authentication
- Backend storage with proper security measures

## Technologies Used

- React 18
- Vite
- Lucide React (icons)
- CSS3 with gradients and animations

## License

MIT
