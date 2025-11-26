# How to Run LinguaPod on Android

Since LinguaPod is a **Progressive Web App (PWA)**, you don't need to build an APK file to run it on your Android phone. You can "install" it directly from your browser.

## Option 1: Run Locally (Same Wi-Fi)

This is the fastest way to test it on your phone right now.

1.  **Start the Server**:
    Open your terminal in the project folder and run:
    ```bash
    npm run dev -- --host
    ```
    *The `-- --host` flag tells Vite to expose the app to your local network.*

2.  **Find Your IP Address**:
    The terminal will show something like:
    ```
    > Local:   http://localhost:5173/
    > Network: http://192.168.1.X:5173/
    ```
    Note the **Network** URL (e.g., `http://192.168.1.5:5173`).

3.  **Open on Android**:
    *   Connect your Android phone to the **same Wi-Fi network** as your computer.
    *   Open Chrome on your phone.
    *   Type the Network URL (e.g., `http://192.168.1.5:5173`) into the address bar.

4.  **Install as App**:
    *   Once the site loads, tap the **three dots menu** (⋮) in Chrome.
    *   Tap **"Add to Home screen"** or **"Install App"**.
    *   LinguaPod will now appear as an icon on your home screen and run like a native app!

## Option 2: Deploy to the Web (Permanent)

If you want to use it anywhere (not just at home), you can deploy it for free using Vercel or Netlify.

1.  **Build the Project**:
    ```bash
    npm run build
    ```
2.  **Deploy**:
    *   Upload the `dist` folder to Netlify Drop (https://app.netlify.com/drop).
    *   Or connect your GitHub repository to Vercel.
3.  **Access**:
    *   Open the provided URL on your phone.
    *   "Add to Home screen" as described above.

## Note on Native APKs
To build a true `.apk` file that you can install manually, you would need to wrap this project using a tool like **Capacitor**. This requires Android Studio and a more complex setup, which we cannot run in this environment. The PWA method (Option 1 or 2) is the modern standard for this type of app.
