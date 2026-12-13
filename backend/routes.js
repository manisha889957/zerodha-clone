const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const { UsersModel } = require("./model/UsersModel");
const { FundsModel } = require("./model/FundsModel");
const { requireAuth } = require("./middleware");

const router = express.Router();

const makeToken = (user) =>
  jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

const publicUser = (u) => ({ id: u._id, name: u.name, email: u.email, phone: u.phone });

// ---------- AUTH ----------
router.post("/signup", async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: "Name, email and password are required" });
    if (password.length < 6)
      return res.status(400).json({ message: "Password must be at least 6 characters" });

    const exists = await UsersModel.findOne({ email: email.toLowerCase() });
    if (exists) return res.status(409).json({ message: "An account with this email already exists" });

    const hash = await bcrypt.hash(password, 10);
    const user = await UsersModel.create({ name, email, phone, password: hash });
    await FundsModel.create({ user: user._id });

    res.status(201).json({ token: makeToken(user), user: publicUser(user) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Could not create account" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: "Email and password are required" });

    const user = await UsersModel.findOne({ email: email.toLowerCase() });
    const ok = user && (await bcrypt.compare(password, user.password));
    if (!ok) return res.status(401).json({ message: "Invalid email or password" });

    res.json({ token: makeToken(user), user: publicUser(user) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Could not log in" });
  }
});

router.get("/me", requireAuth, async (req, res) => {
  const user = await UsersModel.findById(req.userId);
  if (!user) return res.status(401).json({ message: "User not found" });
  res.json(publicUser(user));
});

// ---------- FUNDS ----------
const getOrCreateFunds = async (userId) =>
  (await FundsModel.findOne({ user: userId })) || (await FundsModel.create({ user: userId }));

const fundsView = (f) => ({
  openingBalance: f.openingBalance,
  availableCash: f.availableCash,
  usedMargin: f.usedMargin,
  availableMargin: f.availableCash - f.usedMargin,
  payin: f.payin,
  transactions: [...f.transactions].reverse().slice(0, 10),
});

router.get("/funds", requireAuth, async (req, res) => {
  res.json(fundsView(await getOrCreateFunds(req.userId)));
});

router.post("/funds/add", requireAuth, async (req, res) => {
  const amount = Number(req.body.amount);
  if (!Number.isFinite(amount) || amount <= 0)
    return res.status(400).json({ message: "Enter a valid amount" });
  if (amount > 1000000)
    return res.status(400).json({ message: "Maximum add limit is ₹10,00,000 per transaction" });

  const f = await getOrCreateFunds(req.userId);
  f.availableCash += amount;
  f.payin += amount;
  f.transactions.push({ type: "ADD", amount });
  await f.save();
  res.json(fundsView(f));
});

router.post("/funds/withdraw", requireAuth, async (req, res) => {
  const amount = Number(req.body.amount);
  if (!Number.isFinite(amount) || amount <= 0)
    return res.status(400).json({ message: "Enter a valid amount" });

  const f = await getOrCreateFunds(req.userId);
  if (amount > f.availableCash - f.usedMargin)
    return res.status(400).json({ message: "Amount is more than your available margin" });

  f.availableCash -= amount;
  f.transactions.push({ type: "WITHDRAW", amount });
  await f.save();
  res.json(fundsView(f));
});

module.exports = router;