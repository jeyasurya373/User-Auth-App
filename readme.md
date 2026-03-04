# My App

This is a basic mobile app I made with React Native and TypeScript. It has a Login screen,
Signup screen, and a Home screen. I used React Context API to handle the authentication.

---

## How I Built It

### Step 1 — Created the project

I used Expo with the TypeScript blank template to get started:

```bash
npx create-expo-app@latest UserAuthApp --template blank-typescript
```

### Step 2 — Added the packages I needed

```bash
npx expo install @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context @react-native-async-storage/async-storage
```

### Step 3 — Folder structure I went with

```
Kept it simple — everything inside src/, split by what it does:

context/ — just the one file, AuthContext.tsx, where all the auth logic

screens/ — the three screens: Login, Signup, and Home

navigation/ — AppNavigator.tsx handles which screen you see based on login state

types/ — shared TypeScript types

App.tsx here at the root

```

### Step 4 — Running it

```bash
npx expo start --tunnel
```

I tested it on my Android phone using Expo Go. The tunnel flag was needed to get it
working on the real device.

---

## What I Built

### Auth Context

This is basically where all the login/logout/signup logic lives. Any screen that needs
to know about the current user just calls `useAuth()`.

What it handles:

- **login** — checks if the email and password match a saved user
- **signup** — creates a new user, won't allow duplicate emails
- **logout** — clears out the current session
- **user** — holds the logged-in user's name and email

### Login Screen

It's a standard login form. Has email and password fields. When you hit login it runs
through a few checks before actually logging in — empty fields, bad email format, wrong
credentials. I also added a show/hide toggle for the password field. There's a link at
the bottom to go to signup if you don't have an account yet.

### Signup Screen

Same idea as login but with a name field added. Validates that nothing is empty, email
looks right, password is at least 6 characters, and that the email isn't already taken.
Has the eye icon for password too. Link at the bottom to go back to login.

### Home Screen

Once you're logged in this is what you see. Shows your name and email, a little avatar
circle with the first letter of your name, and a logout button that takes you back to
the login screen.

### Navigation

Used React Navigation's native stack. If you're logged in you go to Home, if not you
see Login. No back button visible since I turned off the header.

### Keeping You Logged In

Used AsyncStorage to save the session so you don't get logged out every time you close
the app. Logging out clears it.

---

## Validation

- Name — can't be empty
- Email — needs to be a proper email format
- Password — at least 6 characters
