# 🏋️ Daily Warmup App

A free, no-account daily warmup app for **gym** and **home** — built with React.

## Features

- 🏋️ **Gym Mode** — Dynamic activation (jumping jacks, inchworm, high knees, etc.)
- 🏡 **Home Mode** — Mobility & stretch focused (pigeon, child’s pose, spinal twist, etc.)
- ⏱️ Countdown timer with circular progress ring
- 🔔 Audio beeps for transitions (no extra libraries)
- ⏸️ Pause / resume anytime
- 📊 Summary screen when done
- 💯 No login, no ads, no subscriptions

## Stack

- React (with hooks)
- No external dependencies (pure CSS-in-JS styling)

## Getting Started

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/daily-warmup-app.git
cd daily-warmup-app

# 2. Create a Vite + React app
npm create vite@latest . -- --template react
npm install

# 3. Replace src/App.jsx with warmup-app.jsx content

# 4. Run it
npm run dev
```

## Deploy Free (Vercel)

```bash
npm install -g vercel
vercel
```

Or drag the project folder to [vercel.com](https://vercel.com) — it’s free.

## File Structure

```
src/
  App.jsx        ← paste warmup-app.jsx content here
  main.jsx       ← default Vite entry (no changes needed)
```

## License

MIT — free to use, modify, share.
