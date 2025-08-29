# XML Comments trong Odoo OWL Templates

## 🎯 Vấn đề

Khi comment code trong ` xml`` template literals, VS Code sử dụng  `//`thay vì`<!-- -->`.

## ✅ Giải pháp: Sử dụng Inline HTML Extension

### 1. Pattern được đề xuất:

```javascript
static template = xml /*html */`
    <div>
        <!-- Bây giờ Ctrl+/ sẽ tạo XML comments -->
        <p>Content here</p>
    </div>
`;
```

### 2. Cách sử dụng:

1. Thêm comment `/*html */` sau `xml` và trước backtick
2. Đặt cursor bên trong XML template
3. Bấm **Ctrl+/** để toggle comment
4. Select nhiều dòng và bấm **Ctrl+/** để comment block

### 3. Extensions cần thiết:

-   ✅ `pushqrdx.inline-html` (đã cài đặt)
-   ✅ `bierner.comment-tagged-templates` (đã cài đặt)
-   ✅ `plievone.vscode-template-literal-editor` (đã cài đặt)

### 4. Files để test:

-   `SimpleXmlCommentTest.js` - File test đơn giản
-   `XmlCommentApproaches.js` - So sánh các approaches
-   `TatdDashboard.js` - Đã được cập nhật với pattern mới

### 5. Cách test:

1. Mở file `SimpleXmlCommentTest.js`
2. Đặt cursor trong XML template
3. Bấm Ctrl+/ và kiểm tra xem có xuất hiện `<!-- -->` không
4. Select một block XML và test comment nhiều dòng

## 🔧 Cấu hình VS Code

Tất cả cấu hình đã được thêm vào `.vscode/settings.json`:

-   Inline HTML extension settings
-   Language associations
-   Comment configurations
