# API Spec — Robotic Backend

**Base URL:** `http://localhost:3000`

> 🔒 = Yêu cầu JWT token trong header: `Authorization: Bearer <token>`

---

## Authentication

### POST `/authentication/register`

Tạo tài khoản admin mới.

**Request body:**

```json
{ "email": "admin@example.com", "password": "123456" }
```

**Response:** `201` — Object `admin_users`

---

### POST `/authentication/login`

Đăng nhập, lấy JWT token.

**Request body:**

```json
{ "email": "admin@example.com", "password": "123456" }
```

**Response:** `200`

```json
{ "accessToken": "eyJhbGci..." }
```

---

## Upload

### POST `/upload/image` 🔒

Upload ảnh lên server. Dùng để lấy URL nhúng vào HTML content.

**Content-Type:** `multipart/form-data`

| Field   | Type | Mô tả                               |
| ------- | ---- | ----------------------------------- |
| `image` | File | PNG / JPG / JPEG / WebP, tối đa 5MB |

**Response:** `201`

```json
{
  "message": "Upload successful",
  "url": "https://[project_id].supabase.co/storage/v1/object/public/[bucket_name]/1741443234567-123456789.jpg"
}
```

> Dùng URL này để nhúng ảnh vào HTML: `<img src="https://...">`

---

## News

### GET `/news`

Lấy danh sách tất cả tin tức. Không cần auth.

**Response:** `200` — Array of news objects

---

### GET `/news/:id`

Lấy một tin tức theo ID. Không cần auth.

**Response:** `200` — News object

---

### POST `/news` 🔒

Tạo tin tức mới.

**Request body:**

```json
{
  "title": "Tiêu đề tin", // required
  "html_content": "<p>Nội dung</p>", // required
  "thumbnail_url": "/uploads/abc.jpg", // optional
  "description": "Mô tả ngắn" // optional
}
```

**Response:** `201` — News object vừa tạo

---

### PATCH `/news/:id` 🔒

Cập nhật tin tức. Các field đều optional.

**Request body:** (giống POST, tất cả optional)

**Response:** `200` — News object đã cập nhật

---

### DELETE `/news/:id` 🔒

Xóa tin tức.

**Response:** `200` — News object đã xóa

---

## Timelines

### GET `/timelines`

Lấy danh sách tất cả mốc thời gian. Không cần auth.

**Response:** `200` — Array of timeline objects

---

### GET `/timelines/:id`

Lấy một timeline theo ID. Không cần auth.

**Response:** `200` — Timeline object

---

### POST `/timelines` 🔒

Tạo mốc thời gian mới.

**Request body:**

```json
{
  "date": "2025-03-08", // required
  "title": "Vòng loại", // required
  "description": "Mô tả thêm" // optional
}
```

**Response:** `201` — Timeline object vừa tạo

---

### PATCH `/timelines/:id` 🔒

Cập nhật timeline. Các field đều optional.

**Response:** `200` — Timeline object đã cập nhật

---

### DELETE `/timelines/:id` 🔒

Xóa timeline.

**Response:** `200` — Timeline object đã xóa

---

## Stage Rules

### GET `/stage-rules`

Lấy danh sách tất cả luật theo giai đoạn. Không cần auth.

**Response:** `200` — Array of stage-rule objects

---

### GET `/stage-rules/:id`

Lấy một stage-rule theo ID. Không cần auth.

**Response:** `200` — Stage-rule object

---

### POST `/stage-rules` 🔒

Tạo luật cho giai đoạn mới.

**Request body:**

```json
{
  "stage": "Vòng loại", // required
  "html_content": "<p>Nội dung</p>" // required
}
```

**Response:** `201` — Stage-rule object vừa tạo

---

### PATCH `/stage-rules/:id` 🔒

Cập nhật stage-rule. Các field đều optional.

**Response:** `200` — Stage-rule object đã cập nhật

---

### DELETE `/stage-rules/:id` 🔒

Xóa stage-rule.

**Response:** `200` — Stage-rule object đã xóa

---

## Lưu ý chung

| HTTP Code | Ý nghĩa                                               |
| --------- | ----------------------------------------------------- |
| `400`     | Dữ liệu không hợp lệ (thiếu field required, sai type) |
| `401`     | Chưa đăng nhập / token hết hạn                        |
| `404`     | Không tìm thấy resource                               |
| `500`     | Lỗi server                                            |
