# Zego Cloud Integration Setup Guide

This guide will help you set up Zego Cloud for video sessions in your LearnMate application.

## 🚀 Getting Started

### 1. Create a Zego Cloud Account

1. Go to [Zego Cloud Console](https://console.zego.im/)
2. Sign up for a free account
3. Complete the verification process

### 2. Create a New Project

1. In the Zego Cloud Console, click "Create Project"
2. Choose "Video Call" as the project type
3. Enter a project name (e.g., "LearnMate Video Sessions")
4. Select your preferred region
5. Click "Create"

### 3. Get Your Credentials

After creating the project, you'll get:
- **App ID**: A unique identifier for your project
- **Server Secret**: Used for server-side authentication

### 4. Configure Your Application

1. Open `frontend/src/config/zego.js`
2. Replace the placeholder values:

```javascript
export const ZEGO_CONFIG = {
  // Replace with your actual Zego App ID
  appID: YOUR_ACTUAL_APP_ID,
  
  // Replace with your actual Zego Server Secret
  serverSecret: 'YOUR_ACTUAL_SERVER_SECRET',
  
  // Keep other settings as default
  region: 'global',
  // ... rest of the config
};
```

### 5. Test the Integration

1. Start your development server: `npm run dev`
2. Navigate to the Sessions page
3. Click "Join" on any upcoming session
4. Allow camera and microphone permissions
5. You should see your video feed

## 🔧 Features Included

### ✅ Video/Audio Controls
- Toggle video on/off
- Mute/unmute audio
- Screen sharing capability
- Recording functionality (UI ready)

### ✅ Chat Integration
- In-session chat panel
- Real-time messaging
- Message history

### ✅ Responsive Design
- Works on desktop and mobile
- Adaptive video grid
- Touch-friendly controls

### ✅ Connection Management
- Automatic room joining
- Participant tracking
- Connection status indicators

## 🛠️ Advanced Configuration

### Custom Video Settings

You can modify video quality in `config/zego.js`:

```javascript
video: {
  width: 1920,        // Video width
  height: 1080,       // Video height
  frameRate: 30,      // Frames per second
  bitrate: 3000       // Video bitrate (kbps)
}
```

### Custom Audio Settings

```javascript
audio: {
  sampleRate: 48000,  // Audio sample rate
  bitrate: 128,       // Audio bitrate (kbps)
  channels: 2         // Stereo audio
}
```

## 🔒 Security Considerations

### For Production Use

1. **Server-Side Token Generation**: Implement token generation on your backend
2. **Room Access Control**: Add authentication for room access
3. **Rate Limiting**: Implement rate limiting for API calls
4. **HTTPS**: Ensure your application runs on HTTPS

### Token Generation Example

```javascript
// Backend endpoint to generate Zego tokens
app.post('/api/zego/token', async (req, res) => {
  const { roomID, userID } = req.body;
  
  // Generate token using Zego SDK
  const token = ZegoExpressEngine.generateToken04(
    appID,
    serverSecret,
    roomID,
    userID,
    3600 // Token expiry time in seconds
  );
  
  res.json({ token });
});
```

## 🐛 Troubleshooting

### Common Issues

1. **"App ID not found"**
   - Verify your App ID is correct
   - Ensure the project is active in Zego Console

2. **"Server Secret invalid"**
   - Check your Server Secret
   - Ensure no extra spaces or characters

3. **Camera/Microphone not working**
   - Check browser permissions
   - Ensure HTTPS in production
   - Test with different browsers

4. **Connection issues**
   - Check internet connection
   - Verify firewall settings
   - Try different regions

### Debug Mode

Enable debug logging by adding this to your browser console:

```javascript
localStorage.setItem('zego_debug', 'true');
```

## 📱 Browser Support

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 11+
- ✅ Edge 79+
- ❌ Internet Explorer (not supported)

## 📞 Support

- [Zego Documentation](https://docs.zego.im/)
- [Zego Community](https://community.zego.im/)
- [Zego Support](https://www.zego.im/support)

## 🔄 Updates

Keep your Zego SDK updated:

```bash
npm update zego-express-engine-webrtc
```

---

**Note**: This integration uses Zego's free tier. For production applications with high usage, consider upgrading to a paid plan. 