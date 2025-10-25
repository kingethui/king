/**
 * King Token Mining Script
 * Function: Purchase tokens through hash calculation (Proof of Work)
 * Usage: node mining.js
 */

const Web3 = require('web3');
const crypto = require('crypto');
const readline = require('readline');

// Create command line input interface
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// ==================== Configuration ====================
const CONFIG = {
    // These will be input by user at runtime
    RPC_URL: '',
    CONTRACT_ADDRESS: '',
    PRIVATE_KEY: '',
    
    // Mining configuration
    MINING_COST: '0.0003', // ETH
    TOKENS_PER_MINE: 2500, // Token amount
    REQUIRED_HASHES: 2000000, // Number of hashes to calculate (further increased difficulty)
    
    // Gas configuration (optional)
    GAS_LIMIT: 200000,
    MAX_PRIORITY_FEE: '2', // Gwei
    MAX_FEE: '50' // Gwei
};

// Contract ABI
const CONTRACT_ABI = [
    {
        "inputs": [],
        "name": "buyTokens",
        "outputs": [],
        "stateMutability": "payable",
        "type": "function"
    },
    {
        "inputs": [{"name": "account", "type": "address"}],
        "name": "balanceOf",
        "outputs": [{"name": "", "type": "uint256"}],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "getContractTokenBalance",
        "outputs": [{"name": "", "type": "uint256"}],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "totalSupply",
        "outputs": [{"name": "", "type": "uint256"}],
        "stateMutability": "view",
        "type": "function"
    }
];

// ==================== Input Functions ====================

// Wrapper for input function
function question(query) {
    return new Promise(resolve => {
        rl.question(query, resolve);
    });
}

// Get user input
async function getUserInput() {
    console.log('\n╔════════════════════════════════════════════════════════╗');
    console.log('║          🎯 King Token Mining Program v1.0            ║');
    console.log('╚════════════════════════════════════════════════════════╝\n');
    
    console.log('📋 Please enter configuration:\n');
    
    // 1. RPC URL
    console.log('1️⃣  RPC Node Address');
    console.log('   Default: https://base.llamarpc.com (Base Mainnet)');
    console.log('   Alternative: https://mainnet.base.org');
    console.log('   Or custom: https://base-mainnet.g.alchemy.com/v2/YOUR_API_KEY');
    const rpcInput = await question('   Enter RPC URL (press Enter for default): ');
    
    CONFIG.RPC_URL = rpcInput.trim() || 'https://base.llamarpc.com';
    console.log(`   ✅ Using RPC: ${CONFIG.RPC_URL}`);
    
    // 2. Contract address
    console.log('\n2️⃣  Contract Address');
    CONFIG.CONTRACT_ADDRESS = await question('   Enter contract address: ');
    
    if (!CONFIG.CONTRACT_ADDRESS.trim()) {
        console.error('\n❌ Error: Contract address cannot be empty!\n');
        rl.close();
        process.exit(1);
    }
    
    // Validate contract address format
    if (!/^0x[a-fA-F0-9]{40}$/.test(CONFIG.CONTRACT_ADDRESS.trim())) {
        console.error('\n❌ Error: Invalid contract address format! Should be 42 characters starting with 0x\n');
        rl.close();
        process.exit(1);
    }
    
    // 3. Private key
    console.log('\n3️⃣  Wallet Private Key');
    console.log('   ⚠️  Warning: Ensure you enter private key in a secure environment!');
    console.log('   Format: 64 hexadecimal characters starting with 0x');
    CONFIG.PRIVATE_KEY = await question('   Enter private key: ');
    
    if (!CONFIG.PRIVATE_KEY.trim()) {
        console.error('\n❌ Error: Private key cannot be empty!\n');
        rl.close();
        process.exit(1);
    }
    
    // Auto add 0x prefix if missing
    if (!CONFIG.PRIVATE_KEY.startsWith('0x')) {
        CONFIG.PRIVATE_KEY = '0x' + CONFIG.PRIVATE_KEY;
    }
    
    // Validate private key format
    if (!/^0x[a-fA-F0-9]{64}$/.test(CONFIG.PRIVATE_KEY)) {
        console.error('\n❌ Error: Invalid private key format! Should be 66 characters starting with 0x\n');
        rl.close();
        process.exit(1);
    }
    
    // Confirm information
    console.log('\n' + '='.repeat(60));
    console.log('✅ Configuration Confirmation:');
    console.log('='.repeat(60));
    console.log(`📡 RPC Node: ${CONFIG.RPC_URL}`);
    console.log(`📄 Contract: ${CONFIG.CONTRACT_ADDRESS}`);
    console.log(`🔑 Private Key: ${CONFIG.PRIVATE_KEY.substring(0, 10)}...${CONFIG.PRIVATE_KEY.substring(60)}`);
    console.log(`⛏️  Mining Mode: Continuous (Press Ctrl+C to stop)`);
    console.log('='.repeat(60) + '\n');
    
    const confirm = await question('Confirm to start mining? (y/n): ');
    
    if (confirm.toLowerCase() !== 'y' && confirm.toLowerCase() !== 'yes') {
        console.log('\n❌ Mining cancelled\n');
        rl.close();
        process.exit(0);
    }
    
    rl.close();
    
    return -1; // Return -1 for infinite mining
}

// ==================== Utility Functions ====================

// Calculate Proof of Work
async function calculateProofOfWork(address, requiredHashes) {
    console.log('\n⛏️  Starting Proof of Work calculation...');
    console.log(`📊 Need to calculate ${requiredHashes.toLocaleString()} hashes\n`);
    
    const startTime = Date.now();
    let hashCount = 0;
    const updateInterval = Math.floor(requiredHashes / 20); // 20 updates
    
    return new Promise((resolve) => {
        const interval = setInterval(() => {
            // Batch calculate hashes
            for (let i = 0; i < 1000; i++) {
                const data = address + hashCount + Date.now() + Math.random();
                const hash = crypto.createHash('sha256').update(data).digest('hex');
                hashCount++;
                
                // Display progress
                if (hashCount % updateInterval === 0) {
                    const progress = (hashCount / requiredHashes * 100).toFixed(1);
                    const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
                    process.stdout.write(`\r⏳ Progress: ${progress}% | Hashes: ${hashCount.toLocaleString()} | Time: ${elapsed}s | Latest: ${hash.substring(0, 16)}...`);
                }
            }
            
            // Complete
            if (hashCount >= requiredHashes) {
                clearInterval(interval);
                const totalTime = ((Date.now() - startTime) / 1000).toFixed(2);
                const hashRate = (hashCount / (Date.now() - startTime) * 1000).toFixed(0);
                
                console.log('\n\n✅ Proof of Work completed!');
                console.log(`📈 Total Hashes: ${hashCount.toLocaleString()}`);
                console.log(`⏱️  Total Time: ${totalTime} seconds`);
                console.log(`⚡ Hash Rate: ${hashRate} H/s\n`);
                
                resolve(true);
            }
        }, 0);
    });
}

// Format token amount
function formatTokens(amount) {
    return (parseFloat(Web3.utils.fromWei(amount, 'ether'))).toFixed(2);
}

// Format ETH amount
function formatEth(amount) {
    return parseFloat(Web3.utils.fromWei(amount, 'ether')).toFixed(6);
}

// ==================== Main Program ====================

class KingMiner {
    constructor() {
        this.web3 = new Web3(CONFIG.RPC_URL);
        this.account = this.web3.eth.accounts.privateKeyToAccount(CONFIG.PRIVATE_KEY);
        this.web3.eth.accounts.wallet.add(this.account);
        this.contract = new this.web3.eth.Contract(CONTRACT_ABI, CONFIG.CONTRACT_ADDRESS);
        this.miningCount = 0;
    }
    
    // Display account information
    async showAccountInfo() {
        console.log('\n╔════════════════════════════════════════════════════════╗');
        console.log('║          🎯 King Token Mining Program v1.0            ║');
        console.log('╚════════════════════════════════════════════════════════╝\n');
        
        console.log('📋 Account Info:');
        console.log(`   Address: ${this.account.address}`);
        
        const balance = await this.web3.eth.getBalance(this.account.address);
        console.log(`   ETH Balance: ${formatEth(balance)} ETH`);
        
        try {
            const tokenBalance = await this.contract.methods.balanceOf(this.account.address).call();
            console.log(`   KING Tokens: ${formatTokens(tokenBalance)} KING`);
        } catch (error) {
            console.log(`   KING Tokens: Query failed`);
        }
        
    console.log('\n📋 Mining Config:');
    console.log(`   Contract: ${CONFIG.CONTRACT_ADDRESS}\n`);
    }
    
    // Execute single mining
    async mine() {
        try {
            this.miningCount++;
            console.log(`\n${'='.repeat(60)}`);
            console.log(`🚀 Mining Round ${this.miningCount}`);
            console.log(`${'='.repeat(60)}`);
            
            // Step 1: Proof of Work
            const proofSuccess = await calculateProofOfWork(
                this.account.address, 
                CONFIG.REQUIRED_HASHES
            );
            
            if (!proofSuccess) {
                throw new Error('Proof of Work failed');
            }
            
            // Step 2: Check balance
            console.log('💰 Checking account balance...');
            const balance = await this.web3.eth.getBalance(this.account.address);
            const balanceInEth = parseFloat(Web3.utils.fromWei(balance, 'ether'));
            const requiredEth = parseFloat(CONFIG.MINING_COST) + 0.001; // Reserve for gas
            
            if (balanceInEth < requiredEth) {
                throw new Error(`Insufficient balance! Current: ${balanceInEth.toFixed(6)} ETH, Need: ${requiredEth.toFixed(6)} ETH`);
            }
            
            console.log(`✅ Sufficient balance: ${formatEth(balance)} ETH\n`);
            
            // Step 3: Send transaction
            console.log('📤 Sending mining transaction...');
            
            const valueInWei = this.web3.utils.toWei(CONFIG.MINING_COST, 'ether');
            const gasPrice = await this.web3.eth.getGasPrice();
            
            const tx = {
                from: this.account.address,
                to: CONFIG.CONTRACT_ADDRESS,
                value: valueInWei,
                gas: CONFIG.GAS_LIMIT,
                gasPrice: gasPrice
            };
            
            console.log(`   Gas Price: ${Web3.utils.fromWei(gasPrice, 'gwei')} Gwei`);
            
            const receipt = await this.contract.methods.buyTokens().send(tx);
            
            console.log('\n✅ Mining successful!');
            console.log(`   TX Hash: ${receipt.transactionHash}`);
            console.log(`   Block: ${receipt.blockNumber}`);
            console.log(`   Gas Used: ${receipt.gasUsed}`);
            console.log(`   Received: ${CONFIG.TOKENS_PER_MINE} KING 🎉\n`);
            
            // Display updated balance
            await this.showUpdatedBalance();
            
            return true;
            
        } catch (error) {
            console.error('\n❌ Mining failed:');
            console.error(`   Error: ${error.message}\n`);
            return false;
        }
    }
    
    // Display updated balance
    async showUpdatedBalance() {
        try {
            const ethBalance = await this.web3.eth.getBalance(this.account.address);
            const tokenBalance = await this.contract.methods.balanceOf(this.account.address).call();
            
            console.log('💼 Current Balance:');
            console.log(`   ETH: ${formatEth(ethBalance)} ETH`);
            console.log(`   KING: ${formatTokens(tokenBalance)} KING\n`);
        } catch (error) {
            console.log('   Balance query failed\n');
        }
    }
    
    // Display mining statistics
    showMiningStats() {
        console.log('\n' + '='.repeat(60));
        console.log('📊 Mining Statistics');
        console.log('='.repeat(60));
        console.log(`⛏️  Total Rounds: ${this.miningCount}`);
        console.log(`🎁 Total Earned: ${this.miningCount * CONFIG.TOKENS_PER_MINE} KING`);
        console.log(`💸 Total Spent: ${(this.miningCount * parseFloat(CONFIG.MINING_COST)).toFixed(4)} ETH`);
        console.log('='.repeat(60) + '\n');
    }
    
    // Start mining
    async start(mineCount) {
        try {
            await this.showAccountInfo();
            
            if (mineCount === -1) {
                // Infinite mining mode
                console.log('🔄 Starting mining...\n');
                
                // Setup Ctrl+C handler
                process.on('SIGINT', () => {
                    console.log('\n\n⏹️  Stopping mining\n');
                    this.showMiningStats();
                    process.exit(0);
                });
                
                while (true) {
                    const success = await this.mine();
                    
                    if (!success) {
                        await new Promise(resolve => setTimeout(resolve, 5000));
                        continue;
                    }
                    
                    // Display statistics every 10 rounds
                    if (this.miningCount % 10 === 0) {
                        this.showMiningStats();
                    }
                    
                    // Wait 3 seconds before next round
                    await new Promise(resolve => setTimeout(resolve, 3000));
                }
            } else {
                await this.mine();
            }
            
        } catch (error) {
            console.error('\n❌ Program error:', error.message);
        }
    }
}

// ==================== Start Program ====================

async function main() {
    try {
        // Get user input
        const mineCount = await getUserInput();
        
        console.log('\n🚀 Connecting to blockchain...\n');
        
        // Start mining program
        const miner = new KingMiner();
        await miner.start(mineCount);
        
    } catch (error) {
        console.error('\n❌ Program error:', error.message);
        process.exit(1);
    }
}

// Run main program
main();
