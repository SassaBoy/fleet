# FleetPro - Fleet & Transport Management (Namibia)

Stack: MongoDB + Node.js/Express (backend) and React Native / Expo (mobile).
Roles: platform admin (you), owner/admin/accountant/operations/manager/partner, driver.

## What it does
- Companies register (30-day free trial) and manage vehicles, drivers, collections, expenses, maintenance, inspections, handovers, incidents, documents and payslips.
- Drivers sign in to their own portal: vehicle, balance, payslips, submit payments with proof (screenshot / PDF / Word), report incidents.
- Owner approves or rejects each driver payment. Only approved payments count as Paid.
- WhatsApp + email messages (receipts, reminders, payslips, service/licence alerts, handovers, welcome messages, weekly vehicle report).
- Subscription: N$200 per block of 7 vehicles per month. Company pays by Namibian wallet/EFT and uploads proof; platform admin approves, activates or rejects. Reminders go out 7/3/1 days before expiry and every 3 days after. Expired or suspended companies are blocked from changes (data stays safe, view-only).
- Payslip PDFs, reports as PDF and CSV (Excel).

## 1. Backend
1. Install Node.js 18+ (nodejs.org).
2. Open a terminal in the `backend` folder.
3. Copy `.env.example` to `.env` and fill it in (MONGO_URI, JWT_SECRET, PLATFORM_ADMIN_*, SMTP_*).
   - MongoDB Atlas: Network Access > Add IP > Allow access from anywhere. If the `mongodb+srv://` address times out, use the older `mongodb://` string from Connect > Drivers.
4. Run:
   ```
   npm install
   npm start
   ```
   You should see: `FleetPro API on :4000 | email ON | WhatsApp API OFF (links only)`.
5. Windows: allow the port once (PowerShell as Administrator):
   `netsh advfirewall firewall add rule name="FleetAPI" dir=in action=allow protocol=TCP localport=4000 profile=any`
6. Test from your phone's browser: `http://YOUR-PC-IP:4000/api/health` should show `{"ok":true,"db":true,...}`.

## 2. Mobile app
1. In `mobile/config.js` set your PC's IPv4 address (run `ipconfig`), e.g. `http://192.168.1.25:4000/api`.
2. In the `mobile` folder run:
   ```
   npm install
   npx expo install --fix
   npx expo install expo-linear-gradient @expo/vector-icons expo-image-picker expo-document-picker @react-native-community/datetimepicker
   npx expo start -c
   ```
   (`setup-mobile.bat` does all of this on Windows.)
3. Install Expo Go on the phone (same Wi-Fi as the PC) and scan the QR code.

## 3. First use / demo flow
1. Sign in as the platform admin (your PLATFORM_ADMIN_EMAIL) to see Companies and approve subscription payments.
2. On the sign-in screen tap Register to create a company (owner) account.
3. Add a vehicle (Fleet > Vehicles) and a driver (Fleet > Drivers, tick "create login", add email + WhatsApp). The driver gets a welcome message with a temporary password.
4. Sign in as the driver, submit a payment with proof. The owner sees it in Alerts / Collections and approves it.
5. Account > Subscription: choose months, pay by wallet, upload proof. The admin approves it under Companies.

## Messaging
- Email works once the SMTP_ lines are set (Gmail App Password).
- WhatsApp: without WA_TOKEN / WA_PHONE_ID the app opens WhatsApp with the message ready (you tap send). With the Meta WhatsApp Cloud API configured, messages are sent automatically in the background.

## Moving to production
Host the backend (Render/Railway/VPS), use HTTPS, set a long random JWT_SECRET, put the hosted URL in `mobile/config.js`, and build with `eas build` (store icon/splash come from `mobile/assets`). Expo Go always shows its own splash; the custom splash appears in a built app.

## Notes
- Uploaded files live in `backend/uploads` (use cloud storage when scaling).
- Never commit `.env`. Reset any database password that was shared in chat.
- Not tested on a live device by me: run the demo flow once before presenting.
