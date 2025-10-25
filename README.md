# ⛏️ King Token Mining Script

Automatically mine KING tokens through Proof of Work calculation.

---

## 🎯 Quick Start

### Step 1: Clone Repository
```bash
git clone https://github.com/kingethui/king.git
cd king
```

Or download ZIP from: https://github.com/kingethui/king

### Step 2: Install Node.js
Download and install: https://nodejs.org/ (Choose LTS version)

### Step 3: Install Dependencies
```bash
npm install
```

### Step 4: Start Mining
```bash
node mining.js
```

---

## 💻 Usage Guide

After running, you'll be prompted to enter:

### 1. RPC Node
- Press **Enter** to use default Base Mainnet node (recommended)
- Or enter your own Base RPC address

### 2. Contract Address
- Enter KING token contract address
- Default: `0x0db420e953558328321A9Ea874A16e3E177b82B1`

### 3. Wallet Private Key
- Get private key from MetaMask
- ⚠️ Keep your private key secure!

### 4. Confirm and Start
- Type `y` to start mining
- Press `Ctrl+C` to stop

---

## ⛏️ Mining Details

### Per Mining Round:
- **Cost**: 0.0003 ETH + Gas fee
- **Reward**: 2500 KING tokens
- **Time**: 4-6 minutes
- **Auto**: Automatically starts next round after completion

### Stop Mining:
Press `Ctrl+C` to stop, statistics will be displayed.

---

## 🔒 Security Tips

- ⚠️ **Never share your private key**
- ⚠️ **Keep your private key secure**
- ⚠️ **Running on Base Mainnet - Real ETH required**
- ⚠️ **Ensure sufficient ETH balance for mining and gas fees**

---

## 📊 Mining Example

```
🚀 Mining Round 1
⛏️  Starting Proof of Work calculation...
⏳ Progress: 100.0% | Hashes: 2,000,000 | Time: 245s

✅ Mining successful!
   TX Hash: 0xabcd...ef01
   Received: 2500 KING 🎉

💼 Current Balance:
   ETH: 0.049700 ETH
   KING: 2500.00 KING
```

---

## 🎉 That's It!

1. `git clone https://github.com/kingethui/king.git` - Clone repository
2. `npm install` - Install dependencies
3. `node mining.js` - Run mining script
4. Follow prompts - Configure settings
5. Wait for mining - Earn tokens
6. `Ctrl+C` - Stop mining

**Start mining now! ⛏️💎**

---

## 📄 License

MIT License
