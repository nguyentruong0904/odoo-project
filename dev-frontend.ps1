# TATD Development Script for Windows
# Auto-reload browser on file save

Write-Host "🚀 Starting TATD Development Environment" -ForegroundColor Green
Write-Host "   Press Ctrl+C to stop" -ForegroundColor Yellow
Write-Host ""

# Check if we're in the right directory
$currentDir = Get-Location
if (!(Test-Path "package.json")) {
    Write-Host "❌ Error: package.json not found. Please run this script from the project root." -ForegroundColor Red
    exit 1
}

# Check if node_modules exists
if (!(Test-Path "node_modules")) {
    Write-Host "📦 Installing dependencies..." -ForegroundColor Blue
    npm install
    Write-Host "✅ Dependencies installed" -ForegroundColor Green
    Write-Host ""
}

# Start development environment
Write-Host "🔧 Starting development services:" -ForegroundColor Blue
Write-Host "   • Tailwind CSS watch mode" -ForegroundColor Gray
Write-Host "   • Browser-sync proxy (http://localhost:3000)" -ForegroundColor Gray
Write-Host "   • File watcher for auto-reload" -ForegroundColor Gray
Write-Host ""
Write-Host "💡 Tips:" -ForegroundColor Yellow
Write-Host "   • Open http://localhost:3000 instead of http://localhost:8069" -ForegroundColor Gray
Write-Host "   • Browser will auto-reload when you save files (Ctrl+S)" -ForegroundColor Gray
Write-Host "   • Make sure Odoo is running on port 8069" -ForegroundColor Gray
Write-Host ""

# Start the development environment
npm run dev:odoo
