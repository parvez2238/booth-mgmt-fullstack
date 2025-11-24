const User = require("../models/User");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const { name, email, phone, password, role } = req.body;
    const user = new User({ name, email, phone, role });
    await user.setPassword(password);
    await user.save();
    res.status(201).json({ id: user._id, name: user.name });
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: "Registration failed", details: err.message });
  }
}

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: "Invalid credentials" });
    const ok = await user.validatePassword(password);
    if (!ok) return res.status(401).json({ error: "Invalid credentials" });
    const token = jwt.sign({ sub: user._id, role: user.role, orgId: user.orgId }, process.env.JWT_SECRET, { expiresIn: "12h" });
    res.json({ accessToken: token, user: { id: user._id, name: user.name, role: user.role } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Login failed" });
  }
}
