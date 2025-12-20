const http = require('http');
const os = require('os');
const { exec } = require('child_process');

function getLocalIPs() {
    const interfaces = os.networkInterfaces();
    const results = [];
    for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name]) {
            if (iface.family === 'IPv4' && !iface.internal) {
                results.push({ name, address: iface.address });
            }
        }
    }
    return results;
}

function checkPort(port) {
    return new Promise((resolve, reject) => {
        const req = http.get(`http://localhost:${port}/api/v1`, (res) => {
            resolve(true);
        });
        req.on('error', () => resolve(false));
        req.end();
    });
}

async function main() {
    console.log('🔍 Diagnostics Tool for Uber Clone\n');

    // 1. Check Docker Backend
    console.log('1️⃣ Checking Backend Status...');
    const backendOn3000 = await checkPort(3000);
    if (backendOn3000) {
        console.log('✅ Backend is responding on port 3000');
    } else {
        console.log('❌ Backend is NOT responding on port 3000');
        console.log('   -> Ensure Docker container is running: "docker-compose up -d"');
        console.log('   -> Check logs: "docker logs uber-clone-backend"');
    }

    // 2. Identify Valid IPs
    console.log('\n2️⃣ Available Local IPs:');
    const ips = getLocalIPs();
    ips.forEach(ip => {
        console.log(`   - ${ip.name}: ${ip.address}`);
    });
    console.log('   (Use the Wi-Fi or Ethernet IP in your .env file)');

    // 3. Firewall Warning
    console.log('\n3️⃣ Network Advice:');
    console.log('   If using a physical Android device, ensure Windows Firewall accepts port 3000.');
    console.log('   Command to open firewall rule (Run as Admin):');
    console.log('   netsh advfirewall firewall add rule name="Open Port 3000" dir=in action=allow protocol=TCP localport=3000');

    // 4. Recommendation
    console.log('\n✅ RECOMMENDATION:');
    if (ips.length > 0) {
        const bestIp = ips.find(i => i.name.toLowerCase().includes('wi-fi'))?.address || ips[0].address;
        console.log(`Update .env EXPO_PUBLIC_API_URL to: http://${bestIp}:3000/api/v1`);
    } else {
        console.log('Could not determine IP. Please check network settings.');
    }
}

main();
