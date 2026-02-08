# vTrade API Documentation for Mobile Apps

This document provides comprehensive API documentation for integrating vTrade with mobile applications built using React Native or Swift.

## Base URL

```
Production: https://vtrade.bupropious.xyz/api/
```

## Authentication

The vTrade API uses **JWT (JSON Web Tokens)** for authentication. For mobile apps, use **Bearer token authentication** via the `Authorization` header.

### Authentication Flow

1. **Login** to get a JWT token
2. **Store** the token securely on the device
3. **Include** the token in the `Authorization` header for all authenticated requests

---

## API Endpoints

### 1. Authentication

#### POST /api/auth/register

Register a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePassword123"
}
```

**Response (200 OK):**
```json
{
  "message": "User registered successfully",
  "user": {
    "id": "user_123",
    "email": "john@example.com",
    "name": "John Doe"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### POST /api/auth/login

Login with existing credentials.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePassword123"
}
```

**Response (200 OK):**
```json
{
  "message": "Login successful",
  "user": {
    "id": "user_123",
    "email": "john@example.com",
    "name": "John Doe"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Save the `token` value for use in subsequent requests.**

---

### 2. Wallet

#### GET /api/wallet

Get user's wallet balance and information.

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (200 OK):**
```json
{
  "wallet": {
    "id": "wallet_123",
    "userId": "user_123",
    "balance": "10000.00",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-15T12:30:00.000Z"
  },
  "user": {
    "name": "John Doe"
  }
}
```

---

### 3. Crypto Assets

#### GET /api/crypto

Get list of available cryptocurrencies.

**Query Parameters:**
- `query` (optional): Search for specific cryptocurrency (e.g., "Bitcoin" or "BTC")

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (200 OK):**
```json
{
  "cryptos": [
    {
      "id": "bitcoin",
      "symbol": "BTC",
      "name": "Bitcoin",
      "current_price": 45000.50,
      "price_change_percentage_24h": 2.5,
      "market_cap": 850000000000,
      "image": "https://assets.coingecko.com/coins/images/..."
    }
  ]
}
```

---

### 4. Trading

#### POST /api/trade

Execute a buy or sell trade.

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Request Body:**
```json
{
  "cryptoId": "bitcoin",
  "type": "buy",
  "amount": 0.5,
  "price": 45000.50
}
```

**Response (200 OK):**
```json
{
  "message": "Trade executed successfully",
  "transaction": {
    "id": "tx_123",
    "userId": "user_123",
    "cryptoId": "bitcoin",
    "type": "buy",
    "amount": "0.5",
    "price": "45000.50",
    "total": "22500.25",
    "createdAt": "2024-01-15T12:45:00.000Z"
  }
}
```

---

### 5. Portfolio

#### GET /api/portfolio

Get user's cryptocurrency holdings.

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (200 OK):**
```json
{
  "holdings": [
    {
      "cryptoId": "bitcoin",
      "symbol": "BTC",
      "name": "Bitcoin",
      "amount": "0.5",
      "averagePrice": "44000.00",
      "currentPrice": "45000.50",
      "totalValue": "22500.25",
      "profitLoss": "500.25",
      "profitLossPercentage": 2.27
    }
  ]
}
```

---

### 6. Transaction History

#### GET /api/transactions

Get user's transaction history.

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (200 OK):**
```json
{
  "transactions": [
    {
      "id": "tx_123",
      "userId": "user_123",
      "cryptoId": "bitcoin",
      "type": "buy",
      "amount": "0.5",
      "price": "45000.50",
      "total": "22500.25",
      "createdAt": "2024-01-15T12:45:00.000Z"
    }
  ]
}
```

---

## Error Responses

All endpoints may return the following error responses:

### 400 Bad Request
```json
{
  "error": "Invalid input",
  "details": { /* validation errors */ }
}
```

### 401 Unauthorized
```json
{
  "error": "Unauthorized"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error"
}
```

---

## Code Examples

### React Native Example

```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL = 'https://your-domain.com';

// Login and save token
async function login(email: string, password: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();
    
    if (response.ok) {
      // Save token to AsyncStorage
      await AsyncStorage.setItem('authToken', data.token);
      return data;
    } else {
      throw new Error(data.error || 'Login failed');
    }
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
}

// Make authenticated request
async function getWallet() {
  try {
    const token = await AsyncStorage.getItem('authToken');
    
    if (!token) {
      throw new Error('No auth token found');
    }

    const response = await fetch(`${API_BASE_URL}/api/wallet`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await response.json();
    
    if (response.ok) {
      return data;
    } else {
      throw new Error(data.error || 'Failed to fetch wallet');
    }
  } catch (error) {
    console.error('Wallet fetch error:', error);
    throw error;
  }
}

// Execute a trade
async function executeTrade(cryptoId: string, type: 'buy' | 'sell', amount: number, price: number) {
  try {
    const token = await AsyncStorage.getItem('authToken');
    
    if (!token) {
      throw new Error('No auth token found');
    }

    const response = await fetch(`${API_BASE_URL}/api/trade`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ cryptoId, type, amount, price }),
    });

    const data = await response.json();
    
    if (response.ok) {
      return data;
    } else {
      throw new Error(data.error || 'Trade failed');
    }
  } catch (error) {
    console.error('Trade error:', error);
    throw error;
  }
}
```

---

### Swift Example

```swift
import Foundation

class VTradeAPI {
    static let shared = VTradeAPI()
    private let baseURL = "https://your-domain.com"
    private let tokenKey = "authToken"
    
    // MARK: - Authentication
    
    func login(email: String, password: String, completion: @escaping (Result<LoginResponse, Error>) -> Void) {
        let url = URL(string: "\(baseURL)/api/auth/login")!
        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        
        let body: [String: String] = ["email": email, "password": password]
        request.httpBody = try? JSONSerialization.data(withJSONObject: body)
        
        URLSession.shared.dataTask(with: request) { data, response, error in
            if let error = error {
                completion(.failure(error))
                return
            }
            
            guard let data = data else {
                completion(.failure(NSError(domain: "No data", code: 0)))
                return
            }
            
            do {
                let loginResponse = try JSONDecoder().decode(LoginResponse.self, from: data)
                // Save token to UserDefaults
                UserDefaults.standard.set(loginResponse.token, forKey: self.tokenKey)
                completion(.success(loginResponse))
            } catch {
                completion(.failure(error))
            }
        }.resume()
    }
    
    // MARK: - Authenticated Requests
    
    func getWallet(completion: @escaping (Result<WalletResponse, Error>) -> Void) {
        guard let token = UserDefaults.standard.string(forKey: tokenKey) else {
            completion(.failure(NSError(domain: "No auth token", code: 401)))
            return
        }
        
        let url = URL(string: "\(baseURL)/api/wallet")!
        var request = URLRequest(url: url)
        request.setValue("Bearer \(token)", forHTTPHeaderField: "Authorization")
        
        URLSession.shared.dataTask(with: request) { data, response, error in
            if let error = error {
                completion(.failure(error))
                return
            }
            
            guard let data = data else {
                completion(.failure(NSError(domain: "No data", code: 0)))
                return
            }
            
            do {
                let walletResponse = try JSONDecoder().decode(WalletResponse.self, from: data)
                completion(.success(walletResponse))
            } catch {
                completion(.failure(error))
            }
        }.resume()
    }
    
    func executeTrade(cryptoId: String, type: String, amount: Double, price: Double, completion: @escaping (Result<TradeResponse, Error>) -> Void) {
        guard let token = UserDefaults.standard.string(forKey: tokenKey) else {
            completion(.failure(NSError(domain: "No auth token", code: 401)))
            return
        }
        
        let url = URL(string: "\(baseURL)/api/trade")!
        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.setValue("Bearer \(token)", forHTTPHeaderField: "Authorization")
        
        let body: [String: Any] = [
            "cryptoId": cryptoId,
            "type": type,
            "amount": amount,
            "price": price
        ]
        request.httpBody = try? JSONSerialization.data(withJSONObject: body)
        
        URLSession.shared.dataTask(with: request) { data, response, error in
            if let error = error {
                completion(.failure(error))
                return
            }
            
            guard let data = data else {
                completion(.failure(NSError(domain: "No data", code: 0)))
                return
            }
            
            do {
                let tradeResponse = try JSONDecoder().decode(TradeResponse.self, from: data)
                completion(.success(tradeResponse))
            } catch {
                completion(.failure(error))
            }
        }.resume()
    }
}

// MARK: - Response Models

struct LoginResponse: Codable {
    let message: String
    let user: User
    let token: String
}

struct User: Codable {
    let id: String
    let email: String
    let name: String
}

struct WalletResponse: Codable {
    let wallet: Wallet
    let user: UserInfo
}

struct Wallet: Codable {
    let id: String
    let userId: String
    let balance: String
    let createdAt: String
    let updatedAt: String
}

struct UserInfo: Codable {
    let name: String
}

struct TradeResponse: Codable {
    let message: String
    let transaction: Transaction
}

struct Transaction: Codable {
    let id: String
    let userId: String
    let cryptoId: String
    let type: String
    let amount: String
    let price: String
    let total: String
    let createdAt: String
}
```

---

## Security Best Practices

### Token Storage

- **React Native**: Use `@react-native-async-storage/async-storage` or a secure storage library like `react-native-keychain`
- **Swift**: Use `Keychain Services` for secure token storage instead of UserDefaults in production

### HTTPS

Always use HTTPS in production to encrypt data in transit.

### Token Expiration

JWT tokens expire after 24 hours. Implement token refresh logic or prompt users to re-authenticate when tokens expire.

---

## Rate Limiting

Currently, there are no rate limits enforced. This may change in future versions.

---

## Support

For issues or questions, please contact the development team or open an issue in the project repository.
