# 🚀 Crypto Tracker App

A modern **React-based Crypto Tracker** that allows users to explore cryptocurrency markets, view trending coins, track prices, and manage a personalized watchlist.

---

## 📌 Features

* 📊 View top cryptocurrencies with real-time data
* 🔥 Trending coins section
* 🔍 Search cryptocurrencies by name or symbol
* ⭐ Add/remove coins from watchlist
* 📈 Market statistics overview
* 📉 Price charts (per coin)
* 📄 Pagination for large datasets
* 🌙 Responsive UI with Bootstrap

---

## 🛠️ Tech Stack

* **Frontend:** React 19, Vite
* **State Management:** Redux Toolkit
* **Routing:** React Router
* **API Handling:** Axios
* **UI:** Bootstrap, React Icons
* **Notifications:** React Toastify

---

## 📂 Project Structure

```
src/
│── components/        # Reusable UI components
│── features/          # Redux slices & thunks
│── pages/             # Page-level components
│── services/          # API calls
│── context/           # Context API (if used)
│── App.jsx
│── main.jsx
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/singh-abhinay/crypto-tracker.git
cd crypto-tracker
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run development server

```bash
npm run dev
```

### 4. Build for production

```bash
npm run build
```

### 5. Preview build

```bash
npm run preview
```

---

## 🌐 API Integration

The app fetches cryptocurrency data from external APIs using Axios.

Example features powered by APIs:

* Market data
* Trending coins
* Price charts

---

## 🧠 Key Concepts Used

* Redux Toolkit (`createSlice`, `createAsyncThunk`)
* Async data fetching
* Pagination logic
* Infinite scrolling (optional)
* Memoization (`useMemo`, `useCallback`)
* Component reusability

---

## ⭐ Watchlist Feature

* Add coins to watchlist
* Remove coins anytime
* (Optional) Persist data using localStorage

---

## 📸 Screenshots

> Add your screenshots here (Home, Market, Watchlist, Charts)

---

## 🚀 Future Improvements

* ✅ Add Redux Persist for watchlist
* 🔄 Integrate RTK Query for API caching
* 📊 Advanced charting (e.g., TradingView)
* 🌍 Multi-currency support
* 🔔 Price alerts & notifications

---

## 👨‍💻 Author

**Abhinay Pratap Singh**

* GitHub: https://github.com/singh-abhinay
* LinkedIn: https://www.linkedin.com/in/singh-pratap-abhinay/

---

## 💡 Notes

This project demonstrates:

* Real-world React architecture
* State management with Redux
* Performance optimizations
* Scalable frontend design

---

⭐ If you like this project, consider giving it a star!
