# 🔐 KeyGen - Developer Key Generator

A powerful, secure, and 100% client-side web application for generating cryptographic keys, hashes, and encryption tools. All operations happen in your browser - no data ever leaves your device.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/winterholic/key-generator)

## ✨ Features

### 15+ Key Types Supported

🆔 **Identifiers**
- UUID v4 & v1

🎲 **Random Keys** (up to 512 characters)
- Random Strings with custom character sets
- API Keys with prefix/suffix
- JWT Secrets

🔐 **Hashing**
- Hash (MD5, SHA-1, SHA-256, SHA-512)
- HMAC with all SHA algorithms
- **Bcrypt** with configurable rounds (4-16)
- Password hashing

🔒 **Encryption & Decryption**
- **AES Encrypt/Decrypt** (CBC, CTR, GCM modes)
- Base64 Encoding

🔑 **Key Pairs**
- **RSA** (1024/2048/4096 bits)
- **SSH Keys** (OpenSSH format)
- **ED25519** (Modern elliptic curve)

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## 🛡️ Security & Privacy

- ✅ **100% Client-Side** - All generation happens in your browser
- ✅ **No Server Communication** - Zero data transmission
- ✅ **No Tracking** - No cookies, no analytics
- ✅ **Open Source** - Inspect the code yourself

## 🎨 Features

- Beautiful dark/light mode
- One-click copy to clipboard
- History management (last 50 generations)
- Batch generation (up to 20 keys)
- Keyboard shortcuts (Cmd/Ctrl + Enter)
- Fully responsive design

## 🔧 Tech Stack

- React 18 + TypeScript + Vite
- Tailwind CSS + Framer Motion
- Crypto: `crypto-js`, `bcryptjs`, `node-forge`, `tweetnacl`

## 📖 Usage Examples

**Generate SSH Keys**
```
1. Select "SSH Key Pair"
2. Choose 2048 or 4096 bits
3. Generate and copy
```

**Encrypt Data**
```
1. Select "AES Encrypt"
2. Enter text and password
3. Choose encryption mode
4. Copy encrypted output
```

**Hash Password with Bcrypt**
```
1. Select "Bcrypt"
2. Enter password
3. Adjust salt rounds (default: 10)
4. Generate and store hash
```

## 📝 License

MIT License - See [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## ⚠️ Disclaimer

This tool generates cryptographically secure keys suitable for development and production use. For highly sensitive applications, conduct additional security reviews. Never share private keys or encryption passwords.

---

**Made with ❤️ for developers who need quick, secure key generation tools**
