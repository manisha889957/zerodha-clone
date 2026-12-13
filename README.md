<div align="center">

# 📈 Zerodha Clone

### A full-stack online stock trading platform built with the MERN stack

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

[🌐 Live Demo](#) · [🐞 Report a Bug](https://github.com/manisha889957/zerodha-clone/issues) · [💡 Request a Feature](https://github.com/manisha889957/zerodha-clone/issues)

</div>

---

## ✨ About the project

This project recreates the core experience of **Zerodha**, India's largest stock broker: a public landing website, secure sign up and login, and a trading dashboard where users can manage orders, holdings, positions and funds.

> 🎓 Built as a B.Tech Minor Project at **Jagannath University, Jaipur**. It uses sample market data, and no real money is involved.

---

## 🚀 Features

| | Feature | Details |
|---|---|---|
| 🏠 | **Landing website** | Home, Products, Pricing, About and Support pages |
| 🔐 | **Authentication** | Sign up and log in with hashed passwords (bcrypt) and JWT tokens |
| 📊 | **Trading dashboard** | Watchlist, buy order window, charts and a live-style summary |
| 🧾 | **Orders** | Every order you place is saved to MongoDB and listed with its time |
| 💼 | **Holdings and Positions** | Tables with P&L, plus a bar chart of holdings |
| 💰 | **Funds** | Add and withdraw money, with a transaction history for each user |
| 🧩 | **Apps** | Cards for Console, Coin, Kite Connect, Varsity, Streak and more |

---

## 🛠️ Tech stack

<table>
<tr>
<td><b>🎨 Frontend</b></td>
<td>React · React Router · Material UI · Chart.js · Axios · Bootstrap</td>
</tr>
<tr>
<td><b>⚙️ Backend</b></td>
<td>Node.js · Express · Mongoose · bcryptjs · jsonwebtoken · CORS</td>
</tr>
<tr>
<td><b>🗄️ Database</b></td>
<td>MongoDB Atlas</td>
</tr>
<tr>
<td><b>☁️ Hosting</b></td>
<td>Vercel (website and dashboard) · Render (API)</td>
</tr>
</table>

---

## 🗂️ Project structure

```
zerodha-clone/
├── 📁 backend/      Express API and MongoDB models      → port 3002
├── 📁 frontend/     Landing website, signup and login   → port 3000
└── 📁 dashboard/    Trading dashboard                   → port 3001
```

---

## ⚡ Run it locally

You need **Node.js** and a **MongoDB** database (a free MongoDB Atlas cluster works).

**1️⃣ Clone the repository**
```bash
git clone https://github.com/manisha889957/zerodha-clone.git
cd zerodha-clone
```

**2️⃣ Backend**: create `backend/.env`
```env
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=a_long_random_string
```
```bash
cd backend
npm install
npm start
```

**3️⃣ Frontend**: create `frontend/.env` with `PORT=3000`
```bash
cd frontend
npm install
npm start
```

**4️⃣ Dashboard**: create `dashboard/.env` with `PORT=3001`
```bash
cd dashboard
npm install
npm start
```

**5️⃣ Open** `http://localhost:3000`, sign up, and you land on the dashboard. 🎉

---

## 🔑 Environment variables

<details>
<summary><b>Click to see all variables</b></summary>

<br>

| Where | Variable | Purpose |
|---|---|---|
| backend | `MONGO_URL` | MongoDB connection string |
| backend | `JWT_SECRET` | Secret used to sign login tokens |
| frontend | `REACT_APP_API_URL` | Address of the backend |
| frontend | `REACT_APP_DASHBOARD_URL` | Address of the dashboard |
| dashboard | `REACT_APP_API_URL` | Address of the backend |
| dashboard | `REACT_APP_FRONTEND_URL` | Address of the landing website |

</details>

---

## 🔌 API endpoints

<details>
<summary><b>Click to see all endpoints</b></summary>

<br>

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/signup` | Create an account |
| `POST` | `/login` | Log in and get a token |
| `GET` | `/me` | Details of the logged-in user |
| `GET` | `/funds` | Funds of the logged-in user |
| `POST` | `/funds/add` | Add funds |
| `POST` | `/funds/withdraw` | Withdraw funds |
| `GET` | `/allHoldings` | All holdings |
| `GET` | `/allPositions` | All positions |
| `GET` | `/allOrders` | All orders |
| `POST` | `/newOrder` | Place a new order |

</details>

---

## 🔭 Future scope

- [x] Sign up and login with JWT
- [x] Funds with add and withdraw
- [x] Orders saved and listed
- [ ] Sell orders that update holdings
- [ ] Live market data
- [ ] AI-based stock price prediction
- [ ] Price alerts and portfolio analysis

---

## 👩‍💻 Author

**Manisha Kuntal**
B.Tech Computer Science and Engineering · Jagannath University, Jaipur

[![GitHub](https://img.shields.io/badge/GitHub-manisha889957-181717?style=flat-square&logo=github)](https://github.com/manisha889957)

---

<div align="center">

⭐ If you like this project, give it a star! ⭐

</div>
