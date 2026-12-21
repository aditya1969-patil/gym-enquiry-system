# Gym Enquiry System

## Setup

1. **Install Node.js**: Ensure you have Node.js installed. You can download it from [nodejs.org](https://nodejs.org/).

2. **Clone the Repository**:
   ```bash
   git clone https://github.com/your-repo/gym-enquiry-system.git
   cd gym-enquiry-system
   ```

3. **Install Dependencies**:
   ```bash
   npm install
   ```

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```plaintext
VITE_FIREBASE_API_KEY=YOUR_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN=YOUR_FIREBASE_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID=YOUR_FIREBASE_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET=YOUR_FIREBASE_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID=YOUR_FIREBASE_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID=YOUR_FIREBASE_APP_ID
```

Replace `YOUR_FIREBASE_*` with your actual Firebase project configuration values.

## Firebase Setup

1. **Create a Firebase Project**:
   - Go to the [Firebase Console](https://console.firebase.google.com/).
   - Click on "Add project" and follow the instructions.

2. **Enable Firestore**:
   - In the Firebase Console, navigate to "Firestore Database".
   - Click on "Create database" and select "Start in Test Mode" for development.

3. **Enable Firebase Authentication**:
   - In the Firebase Console, navigate to "Authentication".
   - Click on "Get started" and enable "Email/Password" sign-in method.

4. **Add Firebase SDK Configuration**:
   - In the Firebase Console, go to "Project settings".
   - Under "Your apps", add a new web app and copy the Firebase config object.
   - Use this config to set the environment variables as mentioned above.

## Run/Build/Deploy Instructions

### Run Locally

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Deploy to Vercel

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy the Project**:
   ```bash
   vercel
   ```

### Deploy to Netlify

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**:
   ```bash
   netlify login
   ```

3. **Deploy the Project**:
   ```bash
   netlify deploy
   ```

Ensure you have configured your environment variables in the respective hosting provider's dashboard.
