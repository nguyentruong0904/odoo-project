# Auto-Reload Setup cho TATD Project

## 🚀 Cách sử dụng Auto-Reload

### Bước 1: Khởi động Odoo

Đảm bảo Odoo đang chạy trên port 8069:

```bash
docker-compose up
# hoặc khởi động Odoo theo cách thông thường
```

### Bước 2: Khởi động Development Server

#### Cách 1: Sử dụng npm script

```bash
npm run dev:odoo
```

#### Cách 2: Sử dụng PowerShell script

```powershell
.\dev-frontend.ps1
```

#### Cách 3: Sử dụng VS Code Task

-   Mở Command Palette (Ctrl+Shift+P)
-   Gõ "Tasks: Run Task"
-   Chọn "Start Development Server"

### Bước 3: Mở trình duyệt

-   Thay vì mở `http://localhost:8069`
-   Mở `http://localhost:3000`

## ✨ Tính năng

-   **Auto-reload**: Browser tự động reload khi bấm Ctrl+S
-   **Tailwind CSS watch**: CSS được build tự động khi có thay đổi
-   **File watcher**: Theo dõi tất cả file JS, CSS, XML, Python
-   **Proxy**: Chuyển tiếp requests đến Odoo server
-   **Live reload**: Không cần refresh thủ công

## 📁 Files được theo dõi

-   `addons/tatd/static/**/*.{js,css,scss}`
-   `addons/tatd/views/**/*.xml`
-   `addons/tatd/**/*.py`

## 🔧 Cấu hình

### Browser-sync settings (bs-config.js)

-   Proxy: localhost:8069 → localhost:3000
-   Reload delay: 500ms
-   Tắt ghost mode (click/scroll sync)

### VS Code settings

-   Format on save: enabled
-   Auto-save on focus change: enabled
-   File watcher exclusions: node_modules, **pycache**

## 🛠 Troubleshooting

### Browser không auto-reload?

1. Kiểm tra terminal có lỗi không
2. Đảm bảo đang mở http://localhost:3000 (không phải 8069)
3. Kiểm tra Odoo có chạy không

### CSS không update?

1. Kiểm tra Tailwind watch có chạy không
2. Build lại: `npm run build-css`

### Port 3000 bị chiếm?

Sửa port trong:

-   `bs-config.js`
-   `.vscode/settings.json`
-   `package.json`

## 📜 Available Scripts

```bash
npm run dev:odoo          # Start full development environment
npm run dev:watch         # Watch Tailwind CSS only
npm run browser-sync      # Start browser-sync proxy only
npm run build-css         # Build Tailwind CSS once
npm run clean             # Remove generated CSS files
```

## 💡 Tips

1. **Luôn sử dụng port 3000** thay vì 8069 khi develop
2. **Ctrl+S** sẽ trigger auto-reload
3. **Terminal sẽ hiển thị** khi nào browser được reload
4. **Có thể mở nhiều tab** cùng lúc, tất cả đều auto-reload
