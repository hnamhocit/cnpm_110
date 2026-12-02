# Module Spec: 09 - Shared API Contracts

## Phạm vi theo SRS hiện hành

**Hợp đồng hiện hành.** Đối chiếu OpenAPI và route Hono trước khi tích hợp client. mounted cho operation đã đăng ký trong router; planned cho hợp đồng chưa có route. UC-11–14, UC-15–17/25/34, UC-28 và các route catalog, logbook, audit đã được ghi nhận ở OpenAPI. Các phần sau heading lịch sử vẫn cần đối chiếu SRS trước khi dùng.

### FPC-130 · Đối chiếu OpenAPI và route mount — 02/12/2026

Đối chiếu docs/openapi.yaml với route registration trong apps/api/src/index.ts và các router con: 139 operation được đánh dấu mounted khớp đủ 139 method/path đã mount; 6 operation planned chưa có route. Có contract cho UC-06–08 (catalog), UC-10 (audit), UC-35–36 (logbook), AI threshold/scan, đăng ký, theo dõi/chốt vòng, sửa/rút bài. Các request/response DTO mới ghi rõ field, quyền và giới hạn validation đang có.

Các sai khác nghiệp vụ phát hiện trong lần đối chiếu, được giữ lại để nghiệm thu FPC-133: (1) service đăng ký chưa kiểm tra cửa sổ thời gian BR-08; (2) GET registrations nhận userId nhưng chưa kiểm tra Organizer sở hữu cuộc thi; (3) route quét AI chỉ kiểm tra vai trò Admin/Organizer, chưa kiểm tra quyền sở hữu cuộc thi/bài; (4) logbook validator áp giới hạn frame theo format dù SRS BR-23 không đặt giới hạn cố định. Không đánh dấu các sai khác này là đạt chỉ vì operation đã mount.

## Thiết kế trước lần cập nhật SRS

> Tham chiếu lịch sử để truy vết thiết kế và các hợp đồng cũ. Yêu cầu nghiệp vụ hiện hành nằm trong [SRS](../srs.md) và mục trên.

## 1. Domain Entities & Database Mapping

### 1.1 Tổng quan

Tài liệu định nghĩa các DTO và hợp đồng API dùng chung
cho Backend, Web Next.js và Mobile Flutter.

### 1.2 Các nhóm DTO

- Authentication DTOs
- Contest DTOs
- Submission DTOs
- Archive & Exhibition DTOs
- Common Response DTO
- Pagination DTO

### 1.3 Database Mapping

Tài liệu API Contracts không trực tiếp định nghĩa
cấu trúc bảng database.

Việc ánh xạ giữa DTO và database cần đối chiếu
với schema chính thức của Backend.


## 2. Business Rules & Logic Ràng Buộc

### 2.1. API Response Standardization

- Các API cần sử dụng cấu trúc Response thống nhất giữa Backend, Web và Mobile.
- Envelope chung có `code` (HTTP status), `message` và `data`. Runtime còn trả `error` dạng chuỗi khi lỗi hoặc `null` khi thành công.
- HTTP Status phải phản ánh đúng kết quả xử lý.
- Không trả về mật khẩu, token hoặc dữ liệu bí mật trong thông báo lỗi.

### 2.2. DTO Validation Rules

- Backend phải kiểm tra các trường bắt buộc.
- UUID, email và DateTime phải đúng định dạng.
- Các trường số và chuỗi phải tuân thủ giới hạn đã định nghĩa.
- Web và Mobile sử dụng chung các DTO đã được nhóm thống nhất.

### 2.3. Error Handling Rules

- Các lỗi cần được ánh xạ sang HTTP Status phù hợp.
- Dùng danh mục thông báo trong SRS §6.3.
- Không trả về stack trace hoặc thông tin nội bộ trong Response.
- Client không nên phụ thuộc vào chuỗi `message` để phân loại lỗi.

### 2.4. Implementation Notes

- OpenAPI đánh dấu mức triển khai của từng endpoint qua `x-implementation`. Mỗi mục `planned` liên kết tới module chứa hợp đồng.
- Việc thay đổi hợp đồng API cần được nhóm thống nhất trước khi triển khai.


## 3. State Machine & Lifecycle

### 3.1. API Request Lifecycle

Quy trình xử lý một yêu cầu API:

1. **Receive Request:** Backend tiếp nhận HTTP Request từ Web hoặc Mobile.
2. **Validate Input:** Kiểm tra dữ liệu đầu vào theo Request DTO.
3. **Authenticate & Authorize:** Kiểm tra JWT và quyền RBAC đối với API yêu cầu xác thực.
4. **Process Request:** Thực hiện xử lý nghiệp vụ và truy cập dữ liệu khi cần.
5. **Generate Response:** Trả về HTTP Status và Response DTO tương ứng.

### 3.2. Error Handling Lifecycle

1. Backend phát hiện lỗi validation, xác thực, phân quyền hoặc nghiệp vụ.
2. Xác định HTTP Status phù hợp.
3. Đối chiếu ngữ nghĩa thông báo với SRS §6.3.
4. Trả về thông báo lỗi theo API Contract đã thống nhất.
5. Web và Mobile hiển thị thông báo phù hợp.

### 3.3. Lifecycle Notes

- Đây là quy trình xử lý API ở mức tài liệu, không phải các trạng thái được lưu trong database.
- Không phải API nào cũng yêu cầu JWT hoặc RBAC.
- Cấu trúc Response và mã MSG cần được thống nhất với OpenAPI và backend trước khi triển khai.


## 4. Shared API Contracts

### Hành vi các route đang mount

- Bearer token cần thuộc tài khoản hoạt động, phiên còn hiệu lực và đúng phiên bản token. `GET /api/v1/rbac/manage-contest` yêu cầu Admin hoặc Organizer có grant tương ứng. [Module 01](01-auth-and-rbac.md)
- Organizer chỉ sửa/xóa cuộc thi do mình tạo. Danh sách, kiểm duyệt và báo cáo bài thi cũng giới hạn theo quyền sở hữu cuộc thi, kể cả các alias Organizer. [Module 03](03-contest-lifecycle.md) · [Module 05](05-submission-and-proof.md)
- Khi nộp bài, cuộc thi phải đang nhận bài. Sai khổ, vượt giới hạn frame hoặc thiếu Lab/quy trình trả 422. Trùng cuộn–frame trả 409. Xem bảng multipart bên dưới.
- Kiểm duyệt bài thuộc cuộc thi đã công bố, hoàn tất hoặc lưu trữ trả 403. Bài rủi ro AI cao đang bị giữ trả 409 khi duyệt hoặc gỡ cờ. Nhánh REQUEST_PROOF trong route kiểm duyệt vướng ràng buộc trạng thái DB. Route yêu cầu đối chứng độc lập và upload đối chứng vẫn chưa mount.
- Webhook AI nhận tối đa 5 thẻ. Báo cáo đối sánh trả `null` cho kết quả chưa có và `[]` khi thiếu danh sách thẻ. [Module 06](06-ai-verification.md)


### 4.1. Standard Success Response

Tất cả API thuộc phạm vi chuẩn hóa sử dụng cấu trúc JSON thống nhất:

```json

{

  "code": 200,

  "message": "Success",

  "data": {}

}

```

**Field Definitions**

| Field | Data Type | Description |

|---|---|---|

| `code` | Integer | Mã trạng thái của kết quả xử lý |

| `message` | String | Thông báo mô tả kết quả |

| `data` | Object / Array / Null | Dữ liệu trả về từ API |

### 4.2. Success Response Example

Ví dụ API lấy thông tin cuộc thi:

```json

{

  "code": 200,

  "message": "Contest retrieved successfully",

  "data": {

    "id": "550e8400-e29b-41d4-a716-446655440000",

    "name": "Film Photography Contest",

    "status": "published"

  }

}

```

### 4.3. Error Response Example

Đề xuất cấu trúc phản hồi lỗi:

```json

{

  "code": 400,

  "message": "Invalid request data",

  "data": null

}

```

### 4.4. HTTP Status Codes

| HTTP Status | Description |

|---|---|

| 200 | OK – Yêu cầu thành công |

| 201 | Created – Tạo dữ liệu thành công |

| 400 | Bad Request – Dữ liệu không hợp lệ |

| 401 | Unauthorized – Chưa xác thực |

| 403 | Forbidden – Không có quyền |

| 404 | Not Found – Không tìm thấy dữ liệu |

| 409 | Conflict – Xung đột trạng thái dữ liệu |

| 500 | Internal Server Error – Lỗi máy chủ |

**Implementation Note:** Đây là chuẩn Response theo yêu cầu Jira. OpenAPI hiện tại vẫn có những cấu trúc Response khác, vì vậy cần được nhóm thống nhất trước khi áp dụng trên toàn bộ backend.

### 4.5 Common DTO Definitions

#### 4.5.1. DTO Overview

Data Transfer Object (DTO) là cấu trúc dữ liệu dùng để trao đổi thông tin giữa Client (Web Next.js, Mobile Flutter) và Backend API.

DTO được chia thành hai loại chính:

- **Request DTO:** Định nghĩa dữ liệu mà Client gửi đến Backend.

- **Response DTO:** Định nghĩa dữ liệu mà Backend trả về cho Client.

Mục tiêu của việc chuẩn hóa DTO là đảm bảo Web và Mobile sử dụng thống nhất tên trường, kiểu dữ liệu và cấu trúc JSON.

#### 4.5.2. Common Response DTO

Tất cả API thuộc phạm vi chuẩn hóa sử dụng cấu trúc Response chung:

```json

{

  "code": 200,

  "message": "Success",

  "data": {}

}

```

| Field | Data Type | Required | Description |

|---|---|---|---|

| `code` | Integer | Yes | Mã trạng thái phản hồi |

| `message` | String | Yes | Thông báo kết quả xử lý |

| `data` | Object / Array / Null | Yes | Dữ liệu trả về |

#### 4.5.3. Pagination DTO

Pagination DTO được sử dụng cho các API trả về danh sách dữ liệu có phân trang, ví dụ danh sách cuộc thi hoặc tác phẩm triển lãm.

**Pagination Response Example:**

```json

{

  "page": 1,

  "limit": 10,

  "total": 50,

  "totalPages": 5

}

```

| Field | Data Type | Description |

|---|---|---|

| `page` | Integer | Trang hiện tại |

| `limit` | Integer | Số bản ghi tối đa mỗi trang |

| `total` | Integer | Tổng số bản ghi |

| `totalPages` | Integer | Tổng số trang |

#### 4.5.4. Common Data Types

| Data Type | Description | Example |

|---|---|---|

| String | Chuỗi ký tự | `"Film Contest"` |

| Integer | Số nguyên | `200` |

| Number | Giá trị số | `9.5` |

| Boolean | Đúng hoặc sai | `true` |

| UUID | Định danh duy nhất | `"550e8400-e29b-41d4-a716-446655440000"` |

| DateTime | Ngày giờ theo ISO 8601 | `"2026-10-27T08:00:00Z"` |

| Array | Danh sách dữ liệu | `[]` |

| Object | Đối tượng JSON | `{}` |

| Null | Không có giá trị | `null` |

#### 4.5.5. DTO Validation Rules

- Các trường bắt buộc phải được kiểm tra trước khi xử lý.

- UUID phải đúng định dạng.

- Email phải có định dạng hợp lệ.

- Các trường số phải tuân thủ giới hạn quy định.

- Ngày giờ được biểu diễn theo chuẩn ISO 8601.

- Không trả về mật khẩu hoặc thông tin bí mật trong Response DTO.

- Backend phải kiểm tra dữ liệu đầu vào, không chỉ dựa vào validation của Web hoặc Mobile.

#### 4.5.6. Naming Convention

- Sử dụng `camelCase` cho tên trường JSON, ví dụ: `contestId`, `participantId`, `createdAt`.

- Tên trường trong Request và Response phải được thống nhất giữa Backend, Web và Mobile.

- Khi có sự khác biệt giữa tên cột database và tên trường JSON, Backend chịu trách nhiệm ánh xạ dữ liệu.

**Implementation Note:** Các quy ước DTO trong tài liệu này là đề xuất chuẩn hóa theo yêu cầu Jira. Một số API hiện tại có thể sử dụng tên trường hoặc cấu trúc Response khác, cần thống nhất với nhóm trước khi áp dụng.

### 4.6. Authentication DTOs

#### 4.6.1. Authentication DTO Overview

[Module 01](01-auth-and-rbac.md#4-shared-api-contracts-dùng-chung-cho-web--mobile) mô tả các route đã mount cho xác thực định danh, hồ sơ, quản trị tài khoản và RBAC.

#### 4.6.2. Register Request DTO

`POST /api/v1/auth/register` nhận `{ fullName, email, phoneNumber, password }`. Số điện thoại chấp nhận dạng E.164 hoặc 10 chữ số Việt Nam và được chuẩn hóa trước khi lưu.

#### 4.6.3. Register Response DTO

`201 Created` trả `data: { user, status: "PENDING_VERIFICATION", deliveryStatus }`. Client xác thực email bằng OTP, rồi xác thực số điện thoại bằng OTP SMS. Sau đó gọi login để nhận access và refresh token. Khi nhà cung cấp gặp lỗi, phản hồi có `deliveryStatus: "RETRY_REQUIRED"`; client có thể gọi `POST /api/v1/auth/resend-verification`.

#### 4.6.4. Login Request DTO

**Endpoint:** `POST /api/v1/auth/login`

**Purpose:** Xác thực người dùng bằng email và password.

**Request JSON:**

```json

{

  "email": "participant@example.com",

  "password": "SecurePass123!"

}

```

| Field | Data Type | Required | Validation |

|---|---|---|---|

| `email` | String | Yes | Email hợp lệ |

| `password` | String | Yes | Không được để trống |

**Validation Rules:**

- Email và password là các trường bắt buộc.

- Backend kiểm tra thông tin đăng nhập.

- Tài khoản bị khóa không được phép đăng nhập.

#### 4.6.5. Login Response DTO

**HTTP Status:** `200 OK`

**Proposed Standard Response:**

```json

{

  "code": 200,

  "message": "Login successful",

  "data": {

    "user": {

      "id": "550e8400-e29b-41d4-a716-446655440000",

      "fullName": "Nguyen Van A",

      "email": "participant@example.com",

      "role": "Participant"

    },

    "accessToken": "example-access-token",

    "refreshToken": "example-refresh-token"

  }

}

```

**Response Rules:**

- Trả về thông tin người dùng và thông tin xác thực cần thiết.

- Không trả về password.

- Client sử dụng Access Token để gọi các API yêu cầu xác thực.

- Refresh Token phải được bảo vệ và không ghi vào log.

#### 4.6.6. Refresh Token Request DTO

**Endpoint:** `POST /api/v1/auth/refresh`

**Purpose:** Cấp Access Token mới khi Access Token hiện tại hết hạn.

**Request JSON theo OpenAPI hiện tại:**

```json

{

  "refreshToken": "example-refresh-token"

}

```

| Field | Data Type | Required | Description |

|---|---|---|---|

| `refreshToken` | String | Yes | Refresh Token hợp lệ |

**Validation Rules:**

- Refresh Token phải hợp lệ và chưa hết hạn.

- Token đã bị thu hồi không được sử dụng.

- Backend thực hiện Token Rotation theo cơ chế xác thực của hệ thống.

#### 4.6.7. Refresh Token Response DTO

**HTTP Status:** `200 OK`

**Proposed Standard Response:**

```json

{

  "code": 200,

  "message": "Token refreshed successfully",

  "data": {

    "accessToken": "new-example-access-token",

    "refreshToken": "new-example-refresh-token"

  }

}

```

**Response Rules:**

- Trả về Access Token mới.

- Refresh Token được thay thế theo cơ chế Token Rotation.

- Không công khai token trong log hoặc thông báo lỗi.

#### 4.6.8. Logout Request DTO

**Endpoint:** `POST /api/v1/auth/logout`

**Purpose:** Đăng xuất và thu hồi Refresh Token.

**Request JSON theo OpenAPI hiện tại:**

```json

{

  "refreshToken": "example-refresh-token"

}

```

| Field | Data Type | Required | Description |

|---|---|---|---|

| `refreshToken` | String | Yes | Token cần thu hồi |

#### 4.6.9. Logout Response DTO

**HTTP Status:** `200 OK`

**Proposed Standard Response:**

```json

{

  "code": 200,

  "message": "Logout successful",

  "data": null

}

```

**Response Rules:**

- Backend thu hồi Refresh Token tương ứng.

- Client xóa Access Token đang lưu giữ.

- Không cho phép sử dụng lại Refresh Token đã bị thu hồi.

#### 4.6.10. Authentication Error Handling

| HTTP Status | Error Scenario | Description |

|---|---|---|

| 400 | Invalid Request | Thiếu trường hoặc dữ liệu không hợp lệ |

| 401 | Invalid Credentials | Email hoặc password không đúng |

| 401 | Invalid Refresh Token | Refresh Token không hợp lệ hoặc hết hạn |

| 403 | Account Locked | Tài khoản bị khóa |

| 409 | Email Already Exists | Email đã được đăng ký |

**Proposed Error Response:**

```json

{

  "code": 401,

  "message": "Invalid email or password",

  "data": null

}

```

Các trường hợp lỗi sẽ được ánh xạ với mã thông báo `MSG001–MSG028` sau khi danh mục mã được thống nhất.

#### 4.6.11. Security Requirements

- Sử dụng HTTPS khi triển khai môi trường production.

- Không trả về password hoặc password hash trong API Response.

- Access Token được gửi trong header `Authorization: Bearer <token>` khi gọi API cần xác thực.

- Refresh Token phải được lưu trữ an toàn.

- Theo chính sách bảo mật dự án, ưu tiên truyền Refresh Token qua cookie `HttpOnly`, `Secure`, `SameSite=Strict`; OpenAPI hiện tại vẫn mô tả Refresh Token trong JSON body/response, nên cần thống nhất lại với nhóm.

- Backend kiểm tra quyền truy cập bằng JWT và RBAC.

- Không ghi token hoặc dữ liệu xác thực nhạy cảm vào log.

**Implementation Note:** Tên trường Request dựa trên OpenAPI hiện tại. Các Response đã được bọc trong cấu trúc `{ code, message, data }` theo yêu cầu Jira nên là hợp đồng chuẩn hóa đề xuất, chưa phải phản hồi đã được xác nhận từ backend.

### 4.7. Contest DTOs

#### 4.7.1. Contest DTO Overview

Mục này mô tả hợp đồng UC-11–14 theo [SRS](../srs.md) và [Module 03](03-contest-lifecycle.md). Các thao tác ghi yêu cầu Organizer. Chỉ Organizer sở hữu cuộc thi được sao chép hoặc sửa cấu hình, hạng mục và tiêu chí.

| Method và path (dưới `/api/v1`) | Đầu vào và kết quả |
| --- | --- |
| `POST /contests` | Tạo DRAFT, sinh mã CON duy nhất. Payload đầy đủ gồm `name`, năm mốc bắt buộc và các trường tùy chọn `description`, `theme`, `rules`, `coverImageUrl`, `categories`, `rounds`, `awards`. Mỗi hạng mục có thể gửi kèm `criteria`. Lưu toàn bộ trong một transaction. |
| `POST /contests/{id}/duplicate` | Năm mốc mới và `name` tùy chọn. Sinh ID/mã CON mới, trạng thái DRAFT. Sao chép thể lệ, hạng mục, tiêu chí, cấu hình vòng và giải. ID hạng mục và tiêu chí mới thuộc bản sao. Bản sao bắt đầu với dữ liệu đăng ký, bài, phân công, điểm và kết quả rỗng. |
| `PUT /contests/{id}` | Gửi các trường cấu hình cần đổi. Các mốc gửi lên được kiểm tra cùng các mốc đang lưu. Chỉnh sửa cấu hình đóng khi hết hạn nộp hoặc cuộc thi đã vào chấm. |
| `GET/POST /contests/{id}/categories` | GET đọc hạng mục và `isActive`. POST tạo bằng `name`, `description` và `isActive` tùy chọn. |
| `PATCH/DELETE /contests/{id}/categories/{categoryId}` | PATCH nhận `name`, `description` hoặc `isActive`. DELETE chuyển `isActive` sang false. ID và dữ liệu đã liên kết được giữ. Hạng mục tắt chặn nộp bài mới. |
| `GET/PUT /contests/{id}/categories/{categoryId}/criteria` | GET đọc bộ tiêu chí của hạng mục. PUT gửi `criteria: [{name, description?, weight, maxScore?}]` để thay nguyên bộ một cách nguyên tử. Weight là số từ 0.0001 đến 1, tối đa bốn chữ số thập phân. Tổng phải đúng 1.0000, sai tổng trả HTTP 400 với `MSG007`. Bộ tiêu chí đã có điểm tham chiếu được giữ nguyên. |

Năm mốc là `registrationStartAt`, `submissionDeadlineAt`, `judgingStartAt`, `judgingDeadlineAt`, `publishedAt`, theo đúng thứ tự BR-08. Gửi ISO 8601 có múi giờ. Payload sai hoặc thiếu mốc trả HTTP 400 với `MSG008`. API trả kèm `startAt` và `endAt` làm alias của hai mốc đầu. Payload cũ ở ví dụ dưới dùng để lưu nháp. Đưa DRAFT sang SCHEDULED hoặc OPEN kích hoạt lịch. API đọc theo đồng hồ để trả SCHEDULED, OPEN hoặc VERIFYING. Vào chấm và công bố vẫn qua điều kiện của workflow.

`rounds` lưu cấu hình `[{name, order, advanceCount?}]` theo cuộc thi. `awards` lưu `[{code, name, rankOrder, prizeValueVnd?, quota?}]`. Các thao tác điều phối vòng, gán giải và đăng ký hạng mục có task riêng.

Các chức năng bao gồm:

- Create Contest – Tạo cuộc thi mới.

- Get Contest List – Lấy danh sách cuộc thi.

- Get Contest Detail – Xem chi tiết cuộc thi.

- Update Contest – Cập nhật thông tin cuộc thi.

- Delete Contest – Xóa cuộc thi.

Các endpoint hiện được khai báo trong OpenAPI gồm `/contests` và `/contests/{id}`.

**UC-15–16 (FPC-085).** Organizer sở hữu cuộc thi dùng `GET/POST /contests/{id}/rounds` và `PATCH /contests/{id}/rounds/{roundId}`. Cấu hình gồm `name`, `position`, `startAt`, `deadlineAt`, `advanceCount` (null cho vòng cuối), `requiredJudges` (mặc định 1 trên mỗi hạng mục). Các vòng nằm trong cửa sổ chấm của cuộc thi và có thứ tự thời gian không chồng lấn. Vòng đã khóa giữ nguyên cấu hình.

POST /contests/{id}/judges nhận roundId, categoryId và judgeId. GET /contests/{id}/rounds/{roundId}/judges đọc phân công hiệu lực. POST /contests/{id}/rounds/{roundId}/start kiểm tra thời hạn, vòng trước đã khóa và đủ Judge hoạt động theo BR-20. Phân công bị đóng băng khi vòng bắt đầu. Điểm và phiếu khóa của Judge được gắn vòng theo phân công đang chạy. BR-21 chặn Judge có bài dự thi cùng cuộc thi. Đăng ký dùng POST /contests/{id}/register; Organizer tra cứu bằng GET /contests/{id}/registrations. Các yêu cầu BR-08/21 thuộc hợp đồng hiện hành; sai khác triển khai được ghi ở phần FPC-130 trên. Tiến độ/chốt vòng có GET /contests/{id}/judging-progress và POST /contests/{id}/close-judging.

`GET /contests/{id}/rounds/{roundId}/judges` trả mảng gồm `id`, `roundId`, `categoryId`, `judgeId`, `judgeName`, `judgeEmail`, `categoryName`. Các tên/email lấy trực tiếp từ dữ liệu User/Category, chỉ Organizer sở hữu cuộc thi được truy cập; đây không phải DTO chấm ẩn danh của Judge. Response không có trường `status`; trạng thái vòng đọc từ `startedAt`/`lockedAt` của API vòng chấm. Response POST phân công giữ hợp đồng `RoundJudge` hiện có.

#### 4.7.2. Create Contest Request DTO

**Endpoint:** `POST /api/v1/contests`

**Purpose:** Cho phép người dùng có quyền tạo cuộc thi mới.

**Request JSON:**

```json

{

  "name": "Film Photography Contest 2026",

  "description": "Annual film photography competition",

  "startAt": "2026-11-01T00:00:00Z",

  "endAt": "2026-12-01T23:59:59Z",

  "status": "draft"

}

```

**Field Definitions:**

| Field | Data Type | Required | Validation |

|---|---|---|---|

| `name` | String | Theo quy tắc backend | Tối đa 150 ký tự |

| `description` | String / Null | No | Mô tả cuộc thi |

| `startAt` | DateTime / Null | No | Định dạng ISO 8601 |

| `endAt` | DateTime / Null | No | Định dạng ISO 8601 |

| `status` | String | No | Mặc định `draft` |

**Validation Rules:**

- Tên cuộc thi không được vượt quá 150 ký tự.

- `startAt` và `endAt` phải đúng định dạng ngày giờ.

- Đề xuất kiểm tra `endAt` lớn hơn `startAt` khi cả hai được cung cấp.

- Backend phải kiểm tra quyền tạo cuộc thi.

- Cuộc thi mới bắt đầu ở `DRAFT`.

#### 4.7.3. Create Contest Response DTO

**HTTP Status:** `201 Created`

**Proposed Standard Response:**

```json

{

  "code": 201,

  "message": "Contest created successfully",

  "data": {

    "id": "550e8400-e29b-41d4-a716-446655440000",

    "name": "Film Photography Contest 2026",

    "description": "Annual film photography competition",

    "start_at": "2026-11-01T00:00:00Z",

    "end_at": "2026-12-01T23:59:59Z",

    "status": "draft",

    "created_by": "650e8400-e29b-41d4-a716-446655440001",

    "created_at": "2026-10-27T08:00:00Z",

    "updated_at": "2026-10-27T08:00:00Z"

  }

}

```

**Response Rules:**

- Trả về thông tin cuộc thi đã được tạo.

- `id` là UUID của cuộc thi.

- `created_by` xác định người tạo cuộc thi.

- Không trả về dữ liệu nhạy cảm không cần thiết.

#### 4.7.4. Get Contest List Request DTO

**Endpoint:** `GET /api/v1/contests`

**Purpose:** Lấy danh sách cuộc thi có hỗ trợ tìm kiếm, lọc trạng thái và phân trang.

**Query Parameters:**

| Parameter | Data Type | Required | Validation |

|---|---|---|---|

| `search` | String | No | Tìm kiếm theo tên |

| `status` | String | No | `published` hoặc `ongoing` |

| `page` | Integer | No | Tối thiểu 1, mặc định 1 |

| `limit` | Integer | No | 1–100, mặc định 10 |

**Request Example:**

```http

GET /contests?status=published&page=1&limit=10

```

#### 4.7.5. Get Contest List Response DTO

**HTTP Status:** `200 OK`

**Proposed Standard Response:**

```json

{

  "code": 200,

  "message": "Contests retrieved successfully",

  "data": {

    "items": [

      {

        "id": "550e8400-e29b-41d4-a716-446655440000",

        "name": "Film Photography Contest 2026",

        "status": "published"

      }

    ],

    "pagination": {

      "page": 1,

      "limit": 10,

      "total": 1,

      "totalPages": 1

    }

  }

}

```

**Response Rules:**

- `items` chứa danh sách cuộc thi.

- `pagination` chứa thông tin phân trang.

- Nếu không có cuộc thi phù hợp, trả về `items` là mảng rỗng.

- Không trả về thông tin ngoài phạm vi cho phép.

**Implementation Note:** OpenAPI hiện tại sử dụng `data` là mảng cuộc thi và `pagination` nằm ngoài `data`. Cấu trúc `data.items` và `data.pagination` ở ví dụ trên là đề xuất chuẩn hóa, cần được nhóm xác nhận.

#### 4.7.6. Get Contest Detail DTO

**Endpoint:** `GET /api/v1/contests/{id}`

**Purpose:** Lấy thông tin chi tiết của một cuộc thi.

**Path Parameter:**

| Parameter | Data Type | Required | Validation |

|---|---|---|---|

| `id` | UUID | Yes | UUID hợp lệ |

**Proposed Standard Response – 200 OK:**

```json

{

  "code": 200,

  "message": "Contest retrieved successfully",

  "data": {

    "id": "550e8400-e29b-41d4-a716-446655440000",

    "name": "Film Photography Contest 2026",

    "description": "Annual film photography competition",

    "start_at": "2026-11-01T00:00:00Z",

    "end_at": "2026-12-01T23:59:59Z",

    "status": "published"

  }

}

```

**Validation Rules:**

- `id` phải là UUID hợp lệ.

- Cuộc thi phải tồn tại.

- Nếu không tìm thấy, trả về HTTP 404.

#### 4.7.7. Update Contest Request DTO

**Endpoint:** `PUT /api/v1/contests/{id}`

**Purpose:** Cập nhật thông tin cuộc thi.

**Request JSON:**

```json

{

  "name": "Updated Film Photography Contest 2026",

  "description": "Updated contest description"

}

```

**Field Definitions:**

| Field | Data Type | Required | Validation |

|---|---|---|---|

| `name` | String | No | Tối đa 150 ký tự |

| `description` | String / Null | No | Mô tả cuộc thi |

| `startAt` | DateTime / Null | No | ISO 8601 |

| `endAt` | DateTime / Null | No | ISO 8601 |

| `status` | String | No | Giá trị trạng thái hợp lệ |

**Validation Rules:**

- `id` phải là UUID hợp lệ.

- Người dùng phải có quyền cập nhật cuộc thi.

- Các trường được gửi phải hợp lệ.

- Đề xuất yêu cầu ít nhất một trường cần cập nhật.

- Không cho phép cập nhật dữ liệu kết quả đã khóa trái với BR-16.

#### 4.7.8. Update Contest Response DTO

**HTTP Status:** `200 OK`

**Proposed Standard Response:**

```json

{

  "code": 200,

  "message": "Contest updated successfully",

  "data": {

    "id": "550e8400-e29b-41d4-a716-446655440000",

    "name": "Updated Film Photography Contest 2026",

    "description": "Updated contest description",

    "status": "draft"

  }

}

```

**Response Rules:**

- Trả về dữ liệu cuộc thi sau khi cập nhật.

- Không cho phép thao tác cập nhật vượt quá quyền được cấp.

- Các thay đổi phải tuân thủ quy tắc nghiệp vụ của cuộc thi.

#### 4.7.9. Delete Contest DTO

**Endpoint:** `DELETE /api/v1/contests/{id}`

**Purpose:** Xóa cuộc thi theo quyền được cấp.

**Request:** Không có JSON body.

**Path Parameter:** `id` – UUID của cuộc thi.

**Proposed Standard Response – 200 OK:**

```json

{

  "code": 200,

  "message": "Contest deleted successfully",

  "data": null

}

```

**Validation Rules:**

- Cuộc thi phải tồn tại.

- Người dùng phải có quyền xóa cuộc thi.

- Đề xuất sử dụng Soft Delete theo BR-03 thay vì xóa vật lý đối với dữ liệu cần lưu trữ.

- Không được làm mất dữ liệu kết quả đã công bố hoặc vi phạm yêu cầu lưu trữ.

**Implementation Note:** Endpoint DELETE hiện hành cập nhật cờ xóa mềm theo BR-03.

#### 4.7.10. Contest Error Handling

| HTTP Status | Error Scenario | Description |

|---|---|---|

| 400 | Invalid Contest Data | Dữ liệu cuộc thi không hợp lệ |

| 401 | Unauthorized | Chưa xác thực |

| 403 | Forbidden | Không có quyền quản lý |

| 404 | Contest Not Found | Không tìm thấy cuộc thi |

| 409 | Invalid Contest State | Trạng thái cuộc thi không cho phép thao tác |

**Proposed Error Response:**

```json

{

  "code": 404,

  "message": "Contest not found",

  "data": null

}

```

Dùng danh mục thông báo trong SRS §6.3.

#### 4.7.11. Security & Integration Requirements

- Các API tạo, cập nhật và xóa cuộc thi yêu cầu JWT Access Token.

- Backend áp dụng RBAC để kiểm tra quyền quản lý cuộc thi.

- Web và Mobile sử dụng chung các DTO đã thống nhất.

- Không cho phép sửa điểm số, giải thưởng hoặc kết quả đã khóa theo BR-16.

- Không tự động cho phép thay đổi trạng thái cuộc thi nếu chưa đáp ứng quy tắc nghiệp vụ.

- Không trả về thông tin nhạy cảm trong Response.

**Implementation Note:** Các Request DTO và endpoint dựa trên OpenAPI hiện tại. Response được chuẩn hóa theo cấu trúc `{ code, message, data }` của Jira và chưa phải hợp đồng đã triển khai. OpenAPI hiện dùng `snake_case` trong một số trường Contest Response, trong khi Request sử dụng `camelCase`; việc thống nhất tên trường cần được nhóm quyết định.

### 4.8. Submission DTOs

#### 4.8.1. Submission DTO Overview

Submission DTOs định nghĩa cấu trúc dữ liệu trao đổi giữa Client (Web Next.js, Mobile Flutter) và Backend khi người tham gia gửi tác phẩm dự thi nhiếp ảnh phim.

Các thông tin bao gồm:

- Thông tin cuộc thi và hạng mục.

- Tên tác phẩm và mô tả.

- Thông số kỹ thuật phim (Film Metadata).

- File ảnh dự thi (Original Image).

- Bằng chứng âm bản (Negative Proof).

Theo OpenAPI hiện tại, chức năng nộp bài sử dụng endpoint:

`POST /api/v1/submissions`

Request sử dụng `multipart/form-data` để gửi dữ liệu và file ảnh, không phải JSON thuần túy.

#### 4.8.2. Create Submission Request DTO

**Endpoint:** `POST /api/v1/submissions`

**Content-Type:** `multipart/form-data`

**Purpose:** Cho phép Participant gửi tác phẩm tham gia cuộc thi.

**Form Data Example:**

| Field | Example Value |

|---|---|

| `contestId` | `550e8400-e29b-41d4-a716-446655440000` |

| `categoryId` | `650e8400-e29b-41d4-a716-446655440001` |

| `title` | `Sunset on Film` |

| `description` | `A sunset captured using analog film` |

| `filmBrand` | `Kodak` |

| `filmStock` | `Kodak Portra 400` |

| `filmFormat` | `35mm` |

| `isoRated` | `400` |

| `isoShot` | `400` |

| `cameraBody` | `Canon AE-1` |

| `lens` | `50mm f/1.8` |

| `image` | `sunset.jpg` |

| `negativeProof` | `negative-proof.jpg` |

**Field Definitions:**

| Field | Data Type | Required | Validation |

|---|---|---|---|

| `contestId` | UUID | Yes | UUID hợp lệ |

| `categoryId` | UUID | Yes | UUID hợp lệ |

| `title` | String | Yes | Tối đa 255 ký tự |

| `description` | String | No | Tối đa 5000 ký tự |

| `filmBrand` | String | Yes | Tối đa 100 ký tự |

| `filmStock` | String | Yes | Tối đa 150 ký tự |

| `filmFormat` | String | Yes | `135`, `120_645`, `120_66`, `120_67` hoặc `4x5` |

| `isoRated` | Integer | Yes | Lớn hơn hoặc bằng 1 |

| `isoShot` | Integer | Yes | Lớn hơn hoặc bằng 1 |

| `cameraBody` | String | Yes | Tối đa 150 ký tự |

| `lens` | String | No | Tối đa 150 ký tự |

| `rollId` | String | Yes | Tối đa 100 ký tự |

| `frameNumber` | String | Yes | Số nguyên dương, tối đa lần lượt 39/16/12/10/1 theo `filmFormat` |

| `devLabName` | String | Có điều kiện | Tối đa 150 ký tự. Bắt buộc nếu thiếu `devChemistry` |

| `devChemistry` | String | Có điều kiện | Tối đa 50 ký tự. Bắt buộc nếu thiếu `devLabName` |

| `scannerModel` | String | No | Tối đa 150 ký tự |

| `image` | Binary File | Yes | JPEG/JPG hoặc TIFF, tối đa 25 MiB, cạnh ngắn tối thiểu 2000 px (BR-07) |

| `negativeProof` | Binary File | No | Tối đa 20 MiB |

**Validation Rules:**

- Các trường bắt buộc không được bỏ trống.

- `contestId` và `categoryId` phải có định dạng UUID hợp lệ.

- `isoRated` và `isoShot` phải là số nguyên dương.

- File ảnh phải đáp ứng giới hạn kích thước và độ phân giải.

- Backend phải kiểm tra quyền nộp bài.

- Hạng mục được chọn phải thuộc cuộc thi tương ứng.

#### 4.8.3. Film Metadata DTO

Film Metadata DTO lưu thông tin kỹ thuật liên quan đến ảnh phim.

**Metadata Example:**

```json

{

  "filmBrand": "Kodak",

  "filmStock": "Kodak Portra 400",

  "filmFormat": "35mm",

  "isoRated": 400,

  "isoShot": 400,

  "cameraBody": "Canon AE-1",

  "lens": "50mm f/1.8",

  "rollId": "ROLL001",

  "frameNumber": "12",

  "devLabName": "Film Lab",

  "devChemistry": "C-41",

  "scannerModel": "Epson V600"

}

```

**Field Definitions:**

| Field | Data Type | Description |

|---|---|---|

| `filmBrand` | String | Thương hiệu phim |

| `filmStock` | String | Loại phim sử dụng |

| `filmFormat` | String | Khổ phim |

| `isoRated` | Integer | ISO danh định của phim |

| `isoShot` | Integer | ISO sử dụng khi chụp |

| `cameraBody` | String | Tên máy ảnh |

| `lens` | String | Ống kính |

| `rollId` | String | Mã cuộn phim |

| `frameNumber` | String | Số khung hình |

| `devLabName` | String | Phòng lab tráng phim |

| `devChemistry` | String | Hóa chất/quy trình tráng phim |

| `scannerModel` | String | Thiết bị scan phim |

**Implementation Note:** JSON trên chỉ minh họa nhóm trường metadata. Khi gửi `POST /api/v1/submissions`, các trường được truyền trực tiếp trong `multipart/form-data`, không gửi một đối tượng JSON `filmMetadata` riêng trừ khi API được thay đổi.

#### 4.8.4. Submission Response DTO

**HTTP Status:** `201 Created`

**Proposed Standard Response:**

```json

{

  "code": 201,

  "message": "Submission created successfully",

  "data": {

    "id": "750e8400-e29b-41d4-a716-446655440002",

    "contestId": "550e8400-e29b-41d4-a716-446655440000",

    "categoryId": "650e8400-e29b-41d4-a716-446655440001",

    "participantId": "850e8400-e29b-41d4-a716-446655440003",

    "title": "Sunset on Film",

    "status": "PENDING_AI",

    "fileSizeBytes": 2048576,

    "width": 3000,

    "height": 2000

  }

}

```

**Response Rules:**

- Trả về UUID của bài dự thi vừa được tạo.

- Trả về thông tin cần thiết để Client hiển thị trạng thái nộp bài.

- Không trả về thông tin xác thực hoặc khóa truy cập Cloudflare R2.

- Không công khai đường dẫn ảnh Master hoặc Negative Proof cho người dùng không có quyền.

**Implementation Note:** API hiện hành trả HTTP 201 cùng envelope chung. Luồng presigned URL của Module 05 dùng DTO đích.

#### 4.8.5. Submission Status

Theo database schema hiện tại, trường `submissions.status` hỗ trợ các trạng thái:

| Status | Description |

|---|---|

| `PENDING_AI` | Bài dự thi đang chờ xử lý hoặc kiểm tra AI |

| `FLAGGED` | Bài dự thi được đánh dấu để kiểm tra |

| `APPROVED` | Bài dự thi đã được phê duyệt |

| `DISQUALIFIED` | Bài dự thi bị loại |

**Validation Rules:**

- Trạng thái bài dự thi phải thuộc danh sách được hỗ trợ.

- Client không được tự ý thay đổi trạng thái bằng Request nộp bài.

- Việc chuyển trạng thái phải được Backend kiểm tra theo quyền và quy tắc nghiệp vụ.

- Khi kết quả cuộc thi đã công bố, thông tin bài thi đạt giải phải tuân thủ BR-16.

#### 4.8.6. Image & Negative Proof DTO

**Image File:**

| Field | Data Type | Required | Description |

|---|---|---|---|

| `image` | Binary File | Yes | Ảnh chính của bài dự thi |

| `negativeProof` | Binary File | No | Ảnh bằng chứng âm bản |

**Business Rules:**

- Ảnh chính phải đáp ứng giới hạn kích thước và độ phân giải.

- Negative Proof có thể không bắt buộc khi nộp bài ban đầu.

- Tác phẩm đạt giải phải có bằng chứng âm bản đã được xác minh trước khi công bố kết quả theo BR-06.

- Ảnh Master và Negative Proof phải được bảo vệ trong Private Storage.

- Ảnh công khai cho triển lãm phải sử dụng bản WebP đã xử lý và có watermark theo BR-17.

#### 4.8.7. Submission Error Handling

| HTTP Status | Error Scenario | Description |

|---|---|---|

| 400 | Invalid Submission Data | Dữ liệu bài dự thi không hợp lệ |

| 401 | Unauthorized | Người dùng chưa xác thực |

| 403 | Forbidden | Không có quyền nộp bài |

| 413 | File Too Large | File hoặc request vượt giới hạn |

| 415 | Unsupported Media Type | Content-Type không phải `multipart/form-data` |

**Proposed Standard Error Response:**

```json

{

  "code": 400,

  "message": "Invalid submission data",

  "data": null

}

```

Dùng danh mục thông báo trong SRS §6.3.

#### 4.8.8. Security & Integration Requirements

- API nộp bài yêu cầu JWT Access Token.

- Backend xác định người nộp bài từ thông tin xác thực, không tin tưởng `participantId` do Client tự cung cấp.

- Backend kiểm tra quyền truy cập và dữ liệu đầu vào.

- Không trả về khóa truy cập Private Bucket.

- Web Next.js và Mobile Flutter sử dụng chung tên trường Form Data.

- File ảnh phải được gửi bằng `multipart/form-data`.

- Không ghi nội dung file, token hoặc dữ liệu nhạy cảm vào log.

- Việc truy cập ảnh Master và Negative Proof phải tuân thủ chính sách bảo mật của hệ thống.

**Implementation Note:** Request DTO và giới hạn dữ liệu dựa trên OpenAPI hiện tại. Response DTO được chuẩn hóa theo `{ code, message, data }` theo yêu cầu Jira và cần được nhóm xác nhận trước khi áp dụng vào Backend.

### 4.9. Archive & Exhibition DTOs

#### 4.9.1. Archive & Exhibition DTO Overview

Archive & Exhibition DTOs định nghĩa cấu trúc dữ liệu trao đổi giữa Web Next.js, Mobile Flutter và Backend trong quá trình công bố kết quả, lưu trữ tác phẩm và tổ chức triển lãm ảnh trực tuyến.

Các chức năng chính bao gồm:

- Publish Official Results – Công bố kết quả chính thức.

- Archive Contest Results – Lưu trữ tác phẩm đạt giải và vào chung kết.

- Get Published Results – Xem kết quả đã công bố.

- Get Exhibition Gallery – Xem và tìm kiếm tác phẩm triển lãm.

- Get Exhibition Detail – Xem thông tin chi tiết tác phẩm.

- Process Exhibition Image – Tạo ảnh WebP và đóng watermark.

- Get Processing Status – Kiểm tra trạng thái xử lý ảnh.

**Implementation Status:** UC-26, UC-27 và UC-41 đã mount Backend (xem [Module 08](08-archive-and-exhibition.md#phạm-vi-nghiệm-thu-và-trạng-thái-hiện-tại)). OpenAPI có operation tương ứng; các DTO trong mục này vẫn cần đối chiếu response runtime trước tích hợp client. UC-43 có route công khai

#### 4.9.2. Publish Official Results DTO

**Endpoint:** `POST /api/v1/contests/{contestId}/publish-results`

**Purpose:** Công bố kết quả cuộc thi và khóa dữ liệu theo BR-16.

**Authorization:** Organizer được phân quyền quản lý cuộc thi.

**Request DTO:**

```json

{

  "confirm": true

}

```

| Field | Data Type | Required | Validation |

|---|---|---|---|

| `confirm` | Boolean | Yes | Phải bằng `true` |

**Path Parameter:** `contestId` – UUID của cuộc thi.

**Proposed Standard Response – 200 OK:**

```json

{

  "code": 200,

  "message": "Official results published successfully",

  "data": {

    "contestId": "550e8400-e29b-41d4-a716-446655440000",

    "status": "published",

    "resultsLocked": true

  }

}

```

**Validation Rules:**

- Người gọi phải có quyền công bố kết quả.

- Tất cả giám khảo phải hoàn thành và khóa điểm.

- Tác phẩm đạt giải phải có Negative Proof đã được xác minh theo BR-06.

- Sau khi công bố, điểm số, thứ hạng và giải thưởng không được chỉnh sửa theo BR-16.

- Backend phải từ chối mọi yêu cầu thay đổi dữ liệu kết quả đã khóa.

**Status Note:** SRS sử dụng `PUBLISHED`, trong khi OpenAPI hiện tại sử dụng `published`. Ví dụ Response dùng chữ thường để phù hợp OpenAPI; nhóm cần thống nhất cách biểu diễn trước khi triển khai.

#### 4.9.3. Archive Contest Results DTO

**Endpoint:** `POST /api/v1/contests/{contestId}/archive`

**Purpose:** Khởi tạo lưu trữ các tác phẩm đạt giải và vào chung kết.

**Authorization:** Organizer được phân quyền.

**Request DTO:**

```json

{

  "includeFinalists": true,

  "generateWebp": true,

  "applyWatermark": true

}

```

| Field | Data Type | Required | Description |

|---|---|---|---|

| `includeFinalists` | Boolean | Theo thiết kế đề xuất | Bao gồm tác phẩm vào chung kết |

| `generateWebp` | Boolean | Theo thiết kế đề xuất | Tạo ảnh WebP |

| `applyWatermark` | Boolean | Theo thiết kế đề xuất | Đóng watermark bản quyền |

**Proposed Standard Response – 202 Accepted:**

```json

{

  "code": 202,

  "message": "Archive processing started",

  "data": {

    "contestId": "550e8400-e29b-41d4-a716-446655440000",

    "archiveStatus": "PROCESSING"

  }

}

```

**Validation Rules:**

- Cuộc thi phải được công bố kết quả trước khi lưu trữ.

- Chỉ lưu trữ tác phẩm đủ điều kiện.

- Ảnh Master phải tồn tại trong Private Storage.

- Không tạo bản ghi lưu trữ trùng cho cùng một tác phẩm.

- Không thay đổi dữ liệu kết quả đã khóa.

- Không công khai ảnh khi quá trình tạo WebP hoặc watermark chưa hoàn thành.

#### 4.9.4. Get Published Contest Results DTO

**Endpoint:** `GET /api/v1/contests/{contestId}/results`

**Purpose:** Lấy kết quả chính thức đã công bố của cuộc thi.

**Request:** Không có JSON body.

**Proposed Standard Response – 200 OK:**

```json

{

  "code": 200,

  "message": "Published results retrieved successfully",

  "data": {

    "contestId": "550e8400-e29b-41d4-a716-446655440000",

    "status": "published",

    "resultsLocked": true,

    "winners": [

      {

        "submissionId": "650e8400-e29b-41d4-a716-446655440001",

        "title": "Sunset on Film",

        "award": "First Prize",

        "finalScore": 9.5

      }

    ]

  }

}

```

**Response Rules:**

- Chỉ trả về kết quả được phép công khai.

- Điểm số và giải thưởng đã công bố phải là dữ liệu Read-Only.

- Không trả về thông tin bí mật của giám khảo hoặc tài nguyên riêng tư.

- API này không cho phép thay đổi dữ liệu kết quả.

#### 4.9.5. Exhibition Gallery & Faceted Search DTO

**Endpoint:** `GET /api/v1/exhibitions`

**Purpose:** Lấy danh sách tác phẩm triển lãm và hỗ trợ tìm kiếm theo nhiều tiêu chí.

**Query Parameters:**

| Parameter | Data Type | Required | Description |

|---|---|---|---|

| `contestId` | UUID | No | Lọc theo cuộc thi |

| `year` | Integer | No | Lọc theo năm tổ chức |

| `award` | String | No | Lọc theo giải thưởng |

| `filmStock` | String | No | Lọc theo loại phim |

| `camera` | String | No | Lọc theo máy ảnh |

| `filmFormat` | String | No | Lọc theo khổ phim |

| `aiTag` | String | No | Lọc theo thẻ chủ đề AI |

| `page` | Integer | No | Trang hiện tại, tối thiểu 1 |

| `limit` | Integer | No | Số kết quả mỗi trang, đề xuất 1–100 |

**Request Example:**

```http

GET /api/v1/exhibitions?filmStock=Portra&filmFormat=35mm&year=2026&page=1&limit=10

```

**Proposed Standard Response – 200 OK:**

```json

{

  "code": 200,

  "message": "Exhibitions retrieved successfully",

  "data": {

    "items": [

      {

        "id": "750e8400-e29b-41d4-a716-446655440002",

        "title": "Sunset on Film",

        "filmStock": "Kodak Portra 400",

        "camera": "Canon AE-1",

        "filmFormat": "35mm",

        "year": 2026,

        "award": "First Prize",

        "imageUrl": "https://example.com/exhibition/sunset.webp"

      }

    ],

    "pagination": {

      "page": 1,

      "limit": 10,

      "total": 1,

      "totalPages": 1

    }

  }

}

```

**Validation Rules:**

- Cho phép kết hợp nhiều bộ lọc.

- Chỉ trả về tác phẩm đã được công khai.

- Không trả về đường dẫn ảnh Master hoặc Negative Proof.

- Khi không có kết quả, trả về `items` là mảng rỗng.

- Hỗ trợ phân trang.

#### 4.9.6. Exhibition Detail DTO

**Endpoint:** `GET /api/v1/exhibitions/{id}`

**Purpose:** Lấy thông tin chi tiết của một tác phẩm triển lãm.

**Path Parameter:** `id` – UUID của tác phẩm triển lãm.

**Proposed Standard Response – 200 OK:**

```json

{

  "code": 200,

  "message": "Exhibition detail retrieved successfully",

  "data": {

    "id": "750e8400-e29b-41d4-a716-446655440002",

    "title": "Sunset on Film",

    "author": "Nguyen Van A",

    "filmStock": "Kodak Portra 400",

    "iso": 400,

    "camera": "Canon AE-1",

    "lens": "50mm f/1.8",

    "filmFormat": "35mm",

    "lab": "Film Lab",

    "award": "First Prize",

    "imageUrl": "https://example.com/exhibition/sunset.webp",

    "watermarked": true

  }

}

```

**Response Rules:**

- Tác phẩm phải tồn tại và được phép công khai.

- Chỉ cung cấp URL ảnh triển lãm WebP có watermark.

- Không trả về khóa truy cập Private Storage.

- Metadata phải phù hợp với thông tin đã được xác nhận.

- Nếu không tìm thấy tác phẩm, trả về HTTP 404.

#### 4.9.7. Process Exhibition Image DTO

**Endpoint:** `POST /api/v1/exhibitions/{id}/process`

**Purpose:** Yêu cầu xử lý ảnh triển lãm theo BR-17.

**Authorization:** Organizer được phân quyền.

**Request DTO:**

```json

{

  "generateWebp": true,

  "applyWatermark": true

}

```

| Field | Data Type | Required | Validation |

|---|---|---|---|

| `generateWebp` | Boolean | Theo thiết kế đề xuất | Phải tạo WebP khi xử lý ảnh công khai |

| `applyWatermark` | Boolean | Theo thiết kế đề xuất | Không được bỏ qua watermark |

**Proposed Standard Response – 202 Accepted:**

```json

{

  "code": 202,

  "message": "Image processing started",

  "data": {

    "exhibitionId": "750e8400-e29b-41d4-a716-446655440002",

    "status": "PROCESSING"

  }

}

```

**Validation Rules:**

- Ảnh Master phải tồn tại.

- Tác phẩm phải đủ điều kiện triển lãm.

- Không được chỉnh sửa ảnh Master.

- Không được bỏ qua watermark.

- Yêu cầu xử lý lặp lại phải được kiểm soát để tránh tạo dữ liệu trùng.

#### 4.9.8. Exhibition Processing Status DTO

**Endpoint:** `GET /api/v1/exhibitions/{id}/status`

**Purpose:** Kiểm tra trạng thái xử lý ảnh triển lãm.

**Authorization:** Organizer được phân quyền.

**Proposed Standard Response – 200 OK:**

```json

{

  "code": 200,

  "message": "Processing status retrieved successfully",

  "data": {

    "exhibitionId": "750e8400-e29b-41d4-a716-446655440002",

    "status": "READY",

    "watermarked": true

  }

}

```

**Proposed Processing Status Values:**

| Status | Description |

|---|---|

| `PENDING` | Chờ xử lý |

| `PROCESSING` | Đang xử lý |

| `READY` | Đã xử lý thành công |

| `FAILED` | Xử lý thất bại |

| `PUBLISHED` | Đã công khai |

Các trạng thái trên là đề xuất của module Archive & Exhibition, chưa được khai báo đầy đủ trong database hiện tại.

#### 4.9.9. Archive & Exhibition Error Handling

| HTTP Status | Error Scenario | Description |

|---|---|---|

| 400 | Invalid Filter | Tham số tìm kiếm không hợp lệ |

| 401 | Unauthorized | Chưa xác thực |

| 403 | Forbidden | Không có quyền quản lý |

| 404 | Exhibition Not Found | Không tìm thấy tác phẩm |

| 404 | Master Image Not Found | Không tìm thấy ảnh Master |

| 409 | Results Locked | Kết quả đã khóa |

| 409 | Invalid Contest State | Trạng thái cuộc thi không hợp lệ |

| 409 | Proof Not Verified | Bằng chứng âm bản chưa xác minh |

| 500 | Image Processing Failed | Xử lý ảnh thất bại |

**Proposed Standard Error Response:**

```json

{

  "code": 409,

  "message": "Contest is not ready to publish results",

  "data": null

}

```

Dùng danh mục thông báo trong SRS §6.3.

#### 4.9.10. Security & Integration Requirements

- Các API quản lý yêu cầu JWT Access Token và RBAC.

- Organizer chỉ được quản lý các cuộc thi thuộc phạm vi quyền hạn.

- Sau khi công bố kết quả, Backend phải thực thi BR-16 và từ chối cập nhật điểm số, thứ hạng hoặc giải thưởng.

- Ảnh Master và Negative Proof phải được bảo vệ trong Private Storage.

- Chỉ cung cấp ảnh WebP đã tối ưu và có watermark cho người xem công khai.

- Sử dụng Signed URL có thời hạn khi cần truy cập tài nguyên riêng tư.

- Không đưa thông tin bí mật hoặc khóa truy cập Cloudflare R2 vào Response.

- Web Next.js và Mobile Flutter phải sử dụng thống nhất Request DTO và Response DTO.

**Implementation Note:** Các API và DTO Archive & Exhibition trong mục này là thiết kế đề xuất, không phải các endpoint đã được xác nhận triển khai. Một số dữ liệu như giải thưởng, điểm số, AI tags và trạng thái xử lý ảnh cần được hỗ trợ bởi schema hoặc logic backend tương ứng.

## 5. UI/UX Functional Requirements

### 5.1. Message Code Catalog (MSG001–MSG028)

Dùng danh mục mã và ngữ nghĩa tại [SRS §6.3](../srs.md#63-application-messages). HTTP status phản ánh kết quả request. Việc truyền mã MSG trong response cần được định nghĩa theo từng hợp đồng.

### 5.2. Validation & Error Handling

#### 5.2.1. Validation & Error Handling Overview

Validation & Error Handling định nghĩa các quy tắc kiểm tra dữ liệu đầu vào và cách xử lý lỗi thống nhất giữa Backend, Web Next.js và Mobile Flutter.

Mục tiêu:

- Đảm bảo dữ liệu Request hợp lệ trước khi xử lý.

- Ngăn chặn dữ liệu không đúng định dạng hoặc thiếu thông tin.

- Chuẩn hóa cấu trúc phản hồi lỗi.

- Giúp Web và Mobile hiển thị thông báo dễ hiểu.

- Đảm bảo an toàn và bảo mật thông tin hệ thống.

Backend chịu trách nhiệm kiểm tra dữ liệu đầu vào ngay cả khi Client đã thực hiện validation.

#### 5.2.2. General Validation Rules

Các Request DTO phải tuân thủ những quy tắc sau:

| Validation Rule | Description | Example |

|---|---|---|

| Required Field | Không được thiếu trường bắt buộc | `email` |

| Data Type | Kiểu dữ liệu phải hợp lệ | `isoRated` là Integer |

| String Length | Độ dài chuỗi phải nằm trong giới hạn | `name` tối đa 150 ký tự |

| Email Format | Email phải đúng định dạng | `user@example.com` |

| UUID Format | Định danh phải đúng định dạng UUID | `550e8400-e29b-41d4-a716-446655440000` |

| DateTime Format | Ngày giờ theo ISO 8601 | `2026-11-01T00:00:00Z` |

| Numeric Range | Giá trị số phải nằm trong giới hạn | `isoRated` lớn hơn 0 |

| Enum Value | Giá trị phải thuộc danh sách cho phép | `status = draft` |

| File Validation | File phải đáp ứng quy định | Kích thước và định dạng ảnh |

| Business Rule | Dữ liệu phải phù hợp nghiệp vụ | Hạng mục thuộc đúng cuộc thi |

**Validation Requirements:**

- Kiểm tra trường bắt buộc.

- Kiểm tra kiểu dữ liệu và định dạng.

- Kiểm tra giới hạn độ dài và giá trị.

- Kiểm tra tính tồn tại của tài nguyên liên quan.

- Kiểm tra quyền thực hiện thao tác.

- Kiểm tra các điều kiện nghiệp vụ trước khi lưu dữ liệu.

#### 5.2.3. Standard Error Response

Các API thuộc phạm vi chuẩn hóa sử dụng cấu trúc phản hồi lỗi:

```json

{

  "code": 400,

  "message": "Invalid request data",

  "data": null

}

```

**Field Definitions:**

| Field | Data Type | Required | Description |

|---|---|---|---|

| `code` | Integer | Yes | Mã HTTP Status |

| `message` | String | Yes | Thông báo mô tả lỗi |

| `data` | Object / Array / Null | Yes | Thông tin bổ sung nếu được phép |

**Response Rules:**

- `code` phải phù hợp với HTTP Status của Response.

- `message` phải ngắn gọn, dễ hiểu.

- `data` có thể là `null` khi không có thông tin bổ sung.

- Không trả về mật khẩu, token, stack trace hoặc thông tin hệ thống nhạy cảm.

- Không trả về HTTP 200 cho một yêu cầu thực sự thất bại.

#### 5.2.4. Field Validation Error DTO

Đề xuất sử dụng `data.errors` để mô tả các trường không hợp lệ khi cần hiển thị lỗi chi tiết trên Web hoặc Mobile.

**Proposed Validation Error Response:**

```json

{

  "code": 400,

  "message": "Validation failed",

  "data": {

    "errors": [

      {

        "field": "email",

        "message": "Invalid email format"

      },

      {

        "field": "password",

        "message": "Password must contain at least 8 characters"

      }

    ]

  }

}

```

**Field Error Definitions:**

| Field | Data Type | Description |

|---|---|---|

| `field` | String | Tên trường không hợp lệ |

| `message` | String | Nội dung lỗi của trường |

**Validation Rules:**

- Mỗi lỗi phải xác định được trường liên quan nếu có.

- Client có thể hiển thị lỗi bên dưới ô nhập liệu.

- Không đưa dữ liệu nhạy cảm vào thông báo lỗi.

- Cấu trúc `data.errors` là đề xuất mở rộng, cần được nhóm xác nhận.

#### 5.2.5. HTTP Error Status Mapping

| HTTP Status | Error Type | Description |

|---|---|---|

| 400 | Bad Request | Dữ liệu không hợp lệ |

| 401 | Unauthorized | Chưa xác thực hoặc token không hợp lệ |

| 403 | Forbidden | Không có quyền thực hiện |

| 404 | Not Found | Không tìm thấy tài nguyên |

| 409 | Conflict | Xung đột dữ liệu hoặc trạng thái |

| 413 | Payload Too Large | File hoặc request quá lớn |

| 415 | Unsupported Media Type | Định dạng nội dung không hỗ trợ |

| 500 | Internal Server Error | Lỗi máy chủ |

Backend phải trả về HTTP Status phù hợp với kết quả xử lý thực tế.

#### 5.2.6. Authentication Error Handling

Các API Authentication phải xử lý những trường hợp lỗi sau:

| Scenario | HTTP Status | Proposed Message Code |

|---|---|---|

| Email hoặc mật khẩu không đúng | 401 | `MSG004` |

| Access Token hết hạn | 401 | — |

| Token không hợp lệ | 401 | — |

| Người dùng không có quyền | 403 | `MSG005` |

| Tài khoản bị khóa | 403 | — |

| Email đã được đăng ký | 409 | — |

**Example:**

```json

{

  "code": 401,

  "message": "Invalid credentials",

  "data": null

}

```

**Security Rules:**

- Không trả về mật khẩu hoặc password hash.

- Không ghi Access Token hoặc Refresh Token vào log.

- Không tiết lộ chi tiết xác thực không cần thiết.

- Backend phải kiểm tra JWT và quyền truy cập trước khi thực hiện thao tác được bảo vệ.

#### 5.2.7. Contest Error Handling

Các API Contest phải kiểm tra dữ liệu và trạng thái cuộc thi.

| Scenario | HTTP Status | Proposed Message Code |

|---|---|---|

| Dữ liệu cuộc thi không hợp lệ | 400 | — |

| Không tìm thấy cuộc thi | 404 | — |

| Trạng thái cuộc thi không cho phép thao tác | 409 | — |

| Người dùng không có quyền quản lý | 403 | `MSG005` |

**Example:**

```json

{

  "code": 404,

  "message": "Contest not found",

  "data": null

}

```

**Business Rules:**

- Không cho phép cập nhật cuộc thi nếu người dùng không có quyền.

- Kiểm tra thời gian bắt đầu và kết thúc cuộc thi.

- Kiểm tra trạng thái trước khi thực hiện thao tác.

- Không cho phép sửa kết quả đã khóa theo BR-16.

#### 5.2.8. Submission Error Handling

Các API Submission phải kiểm tra dữ liệu bài dự thi và file được tải lên.

| Scenario | HTTP Status | Proposed Message Code |

|---|---|---|

| Dữ liệu bài dự thi không hợp lệ | 400 | — |

| File vượt giới hạn kích thước | 413 | `MSG011` |

| Định dạng file không hỗ trợ | 415 | `MSG011` |

| Không tìm thấy bài dự thi | 404 | — |

| Người dùng không có quyền nộp bài | 403 | `MSG005` |

**Example:**

```json

{

  "code": 413,

  "message": "File too large",

  "data": null

}

```

**Validation Rules:**

- Kiểm tra các trường bắt buộc của Submission DTO.

- Kiểm tra định dạng và kích thước file.

- Kiểm tra `contestId` và `categoryId`.

- Kiểm tra hạng mục có thuộc cuộc thi hay không.

- Kiểm tra quyền của Participant.

- Không tin tưởng `participantId` do Client tự cung cấp.

#### 5.2.9. Archive & Exhibition Error Handling

Các API Archive & Exhibition phải kiểm tra điều kiện công bố kết quả và quyền truy cập tài nguyên.

| Scenario | HTTP Status | Proposed Message Code |

|---|---|---|

| Kết quả đã khóa | 409 | — |

| Negative Proof chưa xác minh | 409 | `MSG026` |

| Không tìm thấy tác phẩm triển lãm | 404 | — |

| Xử lý ảnh thất bại | 500 | — |

| Người dùng không có quyền quản lý | 403 | `MSG005` |

**Example:**

```json

{

  "code": 409,

  "message": "Results already locked",

  "data": null

}

```

**Business Rules:**

- Không cho phép sửa điểm số, thứ hạng hoặc giải thưởng sau khi công bố theo BR-16.

- Tác phẩm đạt giải phải có Negative Proof được xác minh theo BR-06.

- Không công khai ảnh Master hoặc Negative Proof.

- Ảnh triển lãm công khai phải tuân thủ BR-17.

- Chỉ cho phép người có quyền thực hiện thao tác quản lý.

#### 5.2.10. Backend Error Handling Requirements

Backend phải thực hiện các yêu cầu sau:

- Validation Request trước khi xử lý nghiệp vụ.

- Trả về HTTP Status phù hợp.

- Sử dụng cấu trúc Response thống nhất.

- Ánh xạ lỗi sang danh mục MSG sau khi được nhóm phê duyệt.

- Ghi log lỗi phục vụ kiểm tra và bảo trì.

- Không ghi mật khẩu, token hoặc dữ liệu nhạy cảm vào log.

- Không trả về stack trace hoặc thông tin nội bộ cho Client.

- Xử lý lỗi không mong muốn bằng HTTP 500.

- Đảm bảo lỗi không làm thay đổi dữ liệu một cách không nhất quán.

#### 5.2.11. Web & Mobile Error Handling Requirements

**Web Next.js:**

- Kiểm tra HTTP Status và cấu trúc Response.

- Hiển thị thông báo lỗi phù hợp.

- Hiển thị lỗi validation tại các trường nhập liệu.

- Điều hướng đến màn hình đăng nhập khi cần xác thực lại.

- Không hiển thị thông tin kỹ thuật nhạy cảm cho người dùng.

**Mobile Flutter:**

- Sử dụng cùng cấu trúc Response và danh mục lỗi với Web.

- Hiển thị thông báo lỗi phù hợp trên giao diện Mobile.

- Xử lý các lỗi kết nối và lỗi API.

- Hỗ trợ hiển thị lỗi validation.

- Xử lý trường hợp Access Token hết hạn theo cơ chế xác thực đã thống nhất.

#### 5.2.12. Error Handling Implementation Notes

- Cấu trúc `{ code, message, data }` là chuẩn Response theo yêu cầu Jira.

- Dùng danh mục thông báo trong SRS §6.3.

- Trường `messageCode` là phương án mở rộng tùy chọn, không bắt buộc khi nhóm chưa phê duyệt.

- Cấu trúc `data.errors` là đề xuất cho trường hợp validation nhiều trường.

- Các ví dụ module cũ còn trường `success` hoặc `error.code` minh họa hợp đồng dự kiến. Dùng envelope được mô tả trong OpenAPI cho route hiện hành.

- Backend, Web và Mobile cần thống nhất hợp đồng API trước khi thay đổi cách xử lý lỗi trong mã nguồn.

### 5.3. Web & Mobile Integration

#### 5.3.1. Integration Overview

Web & Mobile Integration Requirements định nghĩa các quy tắc tích hợp API dùng chung giữa Backend, Web Next.js và Mobile Flutter.

Mục tiêu:

- Đảm bảo Web và Mobile sử dụng cùng cấu trúc Request DTO và Response DTO.

- Thống nhất cách xử lý dữ liệu JSON.

- Chuẩn hóa cơ chế xác thực và phân quyền.

- Thống nhất cách xử lý lỗi và mã thông báo.

- Hạn chế sự khác biệt trong quá trình phát triển các ứng dụng Client.

Các yêu cầu trong mục này là hợp đồng tích hợp đề xuất, cần được nhóm thống nhất trước khi áp dụng trên toàn bộ hệ thống.

#### 5.3.2. Shared API Response Structure

Web và Mobile phải xử lý cấu trúc Response chuẩn theo yêu cầu Jira:

```json

{

  "code": 200,

  "message": "Success",

  "data": {}

}

```

**Field Definitions:**

| Field | Data Type | Description |

|---|---|---|

| `code` | Integer | Mã trạng thái HTTP |

| `message` | String | Thông báo kết quả |

| `data` | Object / Array / Null | Dữ liệu API trả về |

**Integration Rules:**

- Web và Mobile phải đọc dữ liệu từ trường `data`.

- Trường `data` có thể chứa Object, Array hoặc `null`.

- Không giả định mọi API đều trả về cùng một loại dữ liệu.

- Client phải kiểm tra HTTP Status trước khi xử lý kết quả.

- Không tự ý thay đổi tên trường DTO giữa Web và Mobile.

- Khi Backend thay đổi hợp đồng API, tài liệu phải được cập nhật tương ứng.

#### 5.3.3. Web Next.js Integration Requirements

Web Next.js sử dụng các API Backend để thực hiện chức năng đăng ký, đăng nhập, quản lý cuộc thi, nộp bài và xem triển lãm.

**Requirements:**

- Sử dụng Request DTO và Response DTO đã thống nhất.

- Sử dụng JSON cho các API thông thường.

- Sử dụng `multipart/form-data` cho chức năng tải ảnh dự thi.

- Gửi Access Token khi gọi API yêu cầu xác thực.

- Kiểm tra quyền truy cập và xử lý HTTP Status.

- Hiển thị thông báo lỗi phù hợp với người dùng.

- Hỗ trợ phân trang, tìm kiếm và lọc dữ liệu.

- Không đưa Refresh Token hoặc thông tin bí mật vào log.

**Example – Get Contest List:**

```http

GET /contests?page=1&limit=10

```

**Proposed Response:**

```json

{

  "code": 200,

  "message": "Contests retrieved successfully",

  "data": {

    "items": [

      {

        "id": "550e8400-e29b-41d4-a716-446655440000",

        "name": "Film Photography Contest 2026",

        "status": "published"

      }

    ],

    "pagination": {

      "page": 1,

      "limit": 10,

      "total": 1,

      "totalPages": 1

    }

  }

}

```

#### 5.3.4. Mobile Flutter Integration Requirements

Mobile Flutter sử dụng cùng Backend API với Web Next.js.

**Requirements:**

- Sử dụng cùng Request DTO và Response DTO.

- Thống nhất tên trường JSON và kiểu dữ liệu.

- Xử lý HTTP Status và lỗi API.

- Sử dụng Access Token cho các API yêu cầu xác thực.

- Hỗ trợ gửi file ảnh bằng `multipart/form-data`.

- Hỗ trợ phân trang và lọc danh sách.

- Xử lý các trường hợp mất kết nối hoặc kết nối không ổn định.

- Không lưu trữ token hoặc thông tin nhạy cảm theo cách không an toàn.

**Example – Login Request:**

```json

{

  "email": "participant@example.com",

  "password": "SecurePass123!"

}

```

**Proposed Response:**

```json

{

  "code": 200,

  "message": "Login successful",

  "data": {

    "user": {

      "id": "550e8400-e29b-41d4-a716-446655440000",

      "fullName": "Nguyen Van A",

      "email": "participant@example.com",

      "role": "Participant"

    },

    "accessToken": "example-access-token"

  }

}

```

**Implementation Note:** Cách truyền Refresh Token trên Mobile cần được nhóm thống nhất riêng với cơ chế cookie `HttpOnly` của Web và chính sách bảo mật Backend.

#### 5.3.5. Authentication & Authorization Integration

Web và Mobile sử dụng JWT Access Token để gọi các API yêu cầu xác thực.

**Authorization Header:**

```http

Authorization: Bearer <access_token>

```

**Integration Rules:**

- Backend xác thực JWT trước khi xử lý các API được bảo vệ.

- Backend kiểm tra quyền truy cập bằng RBAC.

- Client không được tự xác định quyền truy cập thay cho Backend.

- Khi Access Token hết hạn, Client thực hiện quy trình Refresh Token theo hợp đồng đã thống nhất.

- Khi Refresh Token không còn hợp lệ, Client yêu cầu người dùng đăng nhập lại.

- Không đưa Access Token hoặc Refresh Token vào URL.

- Không ghi token vào log.

**Supported Roles:**

| Role | Description |

|---|---|

| Admin | Quản trị hệ thống |

| Organizer | Quản lý và tổ chức cuộc thi |

| Judge | Chấm điểm tác phẩm |

| Participant | Tham gia cuộc thi và gửi bài dự thi |

#### 5.3.6. Request Content-Type Requirements

| API Category | Content-Type | Description |

|---|---|---|

| Authentication | `application/json` | Đăng ký, đăng nhập và xác thực |

| Contest Management | `application/json` | Tạo và cập nhật cuộc thi |

| Submission Upload | `multipart/form-data` | Gửi bài dự thi và file ảnh |

| Archive Management | `application/json` | Quản lý lưu trữ và công bố kết quả |

| Exhibition Search | Không yêu cầu Request Body | Tìm kiếm và lọc qua Query Parameters |

**Integration Rules:**

- Client phải gửi Content-Type phù hợp.

- Với `multipart/form-data`, Client phải để thư viện HTTP tạo boundary phù hợp.

- Backend kiểm tra định dạng Request trước khi xử lý.

- Các API GET thông thường không yêu cầu JSON body.

#### 5.3.7. Message Code Integration

Dùng danh mục thông báo trong SRS §6.3.

**Integration Rules:**

- Backend xác định mã thông báo tương ứng với kết quả xử lý.

- Client sử dụng mã thông báo để lựa chọn nội dung hiển thị nếu hợp đồng API có hỗ trợ.

- Không phân loại lỗi bằng cách so sánh trực tiếp chuỗi tiếng Anh trong `message`.

- Web và Mobile có thể hiển thị thông báo bằng ngôn ngữ khác nhau.

- Không thay đổi ý nghĩa của các mã MSG đã được phê duyệt.

**Implementation Note:** Trường `messageCode` chưa nằm trong cấu trúc ba trường bắt buộc của Jira. Việc truyền mã MSG qua trường riêng cần được nhóm xác nhận.

#### 5.3.8. Pagination & Filtering Integration

Các API trả về danh sách cần hỗ trợ phân trang và lọc dữ liệu khi phù hợp.

**Proposed Query Parameters:**

| Parameter | Data Type | Description |

|---|---|---|

| `page` | Integer | Trang hiện tại |

| `limit` | Integer | Số bản ghi mỗi trang |

| `search` | String | Từ khóa tìm kiếm |

| `status` | String | Lọc theo trạng thái |

Các API chuyên biệt có thể bổ sung tham số khác, ví dụ `filmStock`, `filmFormat`, `year` và `award` đối với triển lãm.

**Integration Rules:**

- Web và Mobile phải gửi đúng tên tham số.

- Backend kiểm tra giá trị phân trang.

- Client xử lý danh sách rỗng.

- Cấu trúc phân trang phải thống nhất giữa các ứng dụng.

#### 5.3.9. DateTime & Naming Convention

**DateTime Rules:**

- Sử dụng ISO 8601 cho dữ liệu ngày giờ.

- Ưu tiên trao đổi thời gian dưới dạng UTC.

- Client chuyển đổi sang múi giờ địa phương khi hiển thị.

- Không sử dụng chuỗi ngày giờ không có quy ước rõ ràng.

**Naming Rules:**

- Đề xuất sử dụng `camelCase` cho các trường JSON.

- Ví dụ: `contestId`, `participantId`, `createdAt`, `filmStock`.

- Không tự ý đổi tên trường giữa các ứng dụng.

- Backend chịu trách nhiệm ánh xạ dữ liệu từ database sang DTO.

**Compatibility Note:** OpenAPI hiện tại còn sử dụng `snake_case` ở một số Contest Response. Cần thống nhất tên trường trước khi triển khai đồng bộ Web và Mobile.

#### 5.3.10. API Contract Versioning

Các thay đổi đối với API Contract phải được quản lý để tránh làm hỏng ứng dụng Web hoặc Mobile.

**Requirements:**

- Thay đổi DTO phải được cập nhật trong tài liệu.

- Các thay đổi không tương thích cần được thông báo cho nhóm.

- Không tự ý xóa hoặc đổi tên trường đang được Client sử dụng.

- Cần thống nhất cách quản lý phiên bản API.

- OpenAPI phải được cập nhật khi hợp đồng API được phê duyệt.

**Implementation Note:** OpenAPI hiện tại sử dụng các đường dẫn API chưa hoàn toàn thống nhất tiền tố `/api/v1`. Nhóm cần xác nhận quy ước endpoint trước khi phát triển đồng bộ.

#### 5.3.11. API Integration Testing Requirements

Các nhóm Backend, Web và Mobile cần kiểm tra khả năng tích hợp theo hợp đồng API.

**Suggested Test Cases:**

| Test Case | Expected Result |

|---|---|

| Register với dữ liệu hợp lệ | HTTP 201 |

| Login với thông tin hợp lệ | HTTP 200 |

| Login sai mật khẩu | HTTP 401 |

| Gọi API được bảo vệ khi thiếu token | HTTP 401 |

| Truy cập API không đủ quyền | HTTP 403 |

| Lấy cuộc thi không tồn tại | HTTP 404 |

| Tạo cuộc thi với dữ liệu hợp lệ | HTTP 201 |

| Nộp bài với file hợp lệ | HTTP 201 |

| Nộp file vượt giới hạn | HTTP 413 theo hợp đồng được thống nhất |

| Lấy danh sách cuộc thi | HTTP 200 và dữ liệu phân trang |

| Tìm kiếm triển lãm | HTTP 200 và kết quả phù hợp khi API được triển khai |

**Testing Requirements:**

- Kiểm tra HTTP Status.

- Kiểm tra cấu trúc Response.

- Kiểm tra kiểu dữ liệu của các trường.

- Kiểm tra các trường hợp lỗi.

- Kiểm tra quyền truy cập.

- Kiểm tra dữ liệu giữa Web, Mobile và Backend có thống nhất hay không.

#### 5.3.12. Final Integration Notes

Tài liệu `09-api-contracts.md` đóng vai trò là bản đặc tả DTO và hợp đồng API dùng chung cho Backend, Web Next.js và Mobile Flutter.

Các nội dung cần được nhóm xác nhận trước khi triển khai chính thức:

1. Cấu trúc Response `{ code, message, data }`.

2. Cách truyền mã thông báo từ danh mục SRS §6.3 trong từng API.

3. Có sử dụng trường `messageCode` hay không.

4. Quy ước `camelCase` và `snake_case`.

5. Cấu trúc Pagination DTO.

6. Cơ chế truyền và lưu Refresh Token trên Web và Mobile.

7. Các endpoint Archive & Exhibition còn ở mức đề xuất.

8. Quy ước tiền tố và phiên bản API.

Sau khi được phê duyệt, tài liệu cần được đồng bộ với OpenAPI và mã nguồn Backend để đảm bảo các Client sử dụng cùng một hợp đồng API.
### Hợp đồng đối chứng UC-21–22

- `POST /api/v1/submissions/{id}/request-proof` nhận `{proofType, proofDeadlineAt, reason?}`. `proofType` là `negative` hoặc `contact_sheet`. Organizer nhập hạn tương lai theo ISO 8601 có múi giờ. Yêu cầu, audit và thông báo trong ứng dụng được lưu cùng transaction.
- Participant đọc thông báo của mình tại `GET /api/v1/submissions/my/notifications`. Chi tiết `GET /api/v1/submissions/{id}` và ảnh `GET /api/v1/submissions/{id}/proof/image` giới hạn cho Participant sở hữu bài hoặc Organizer sở hữu cuộc thi.
- `POST /api/v1/submissions/{id}/proof` nhận multipart field `proof`, tối đa 20 MiB. `POST /api/v1/submissions/{id}/verify-proof` lưu xác minh của Organizer. Hết hạn không tự loại. `proofStatus` phản ánh `REQUESTED`, `OVERDUE`, `UPLOADED` hoặc `VERIFIED`.
- Các route duyệt dùng chung kiểm tra proof. Hạng mục có thể đặt `requireNegativeProof`. Khi cần proof, phải tải lên và xác minh trước khi bài chuyển `APPROVED`. Hai quyết định duyệt và loại cạnh tranh chỉ có một quyết định thành công.

### Hợp đồng công bố kết quả UC-26

`POST /api/v1/contests/{id}/publish-results` nhận `{confirm: true, tieBreaks?: [{categoryId, submissionIds, reason}]}`. Organizer sở hữu phải đợi mốc công bố, vòng cuối đã khóa, mọi phiếu bắt buộc đầy đủ và proof bắt buộc đã xác minh. `submissionIds` là toàn bộ nhóm đồng điểm theo thứ tự do Organizer xác nhận, kèm lý do. API xếp hạng theo hạng mục, lấy điểm trung bình có trọng số chỉ từ vòng cuối, làm tròn hai chữ số. Giải áp dụng theo `rankOrder` và `quota` trong từng hạng mục. Khoảng thứ hạng giải không được chồng lấn.

`GET /api/v1/contests/{id}/results` trả bản kết quả bất biến gồm `entries`, `winners`, `roundId`, `publishedAt`, `status: RESULTS_PUBLISHED`, và `resultsLocked: true`. Với cùng cuộc thi, gọi công bố lại trả bản đã lưu. Audit ghi Organizer, cuộc thi, vòng cuối và lý do đồng điểm. Thông báo trong ứng dụng gửi một lần cho mỗi Participant có bài trong vòng cuối. Dữ liệu công khai chỉ dùng URL preview khi đã có.

## 6. Danh mục endpoint

[OpenAPI](../openapi.yaml) liệt kê **91** cặp HTTP method và path đang mount, gồm các alias dưới `/api/v1/organizer/submissions`, và **19** thao tác dự kiến đã có method và path. Dùng `x-implementation` để tra trạng thái và [đăng ký Hono](../../apps/api/src/index.ts) để lần tới route thực tế.

Các chức năng còn thiếu method/path trong đặc tả gồm tra cứu audit log, cấu hình ngưỡng AI, đăng ký cuộc thi, điều phối vòng chấm, sửa metadata hoặc rút bài thi, đọc bảng điểm cá nhân, điều phối lệch điểm và xuất thống kê cuộc thi (UC-28, [Module 11](11-cross-cutting-services.md)). Xem yêu cầu nghiệp vụ tương ứng tại [SRS](../srs.md#22-use-case-catalog).

Route công khai `GET /api/v1/contests/{id}/results` đọc snapshot kết quả chính thức của cuộc thi `RESULTS_PUBLISHED`. DTO lịch trình đầy đủ được mô tả ở mục 4.7. Quy tắc công bố kết quả và lịch trình đích được mô tả trong Module 03 và 08.


### 6.1. Hợp đồng Judging

Năm route dưới đây được đăng ký trong Hono và có trong OpenAPI. Tất cả yêu cầu bearer JWT. Các phản hồi JSON thành công đặt dữ liệu trong `data`.

| Method và path | Quyền và đầu vào | Dữ liệu phản hồi |
| --- | --- | --- |
| `GET /api/v1/judge/assignments` | Judge, theo phân công đang hoạt động | `items`, `total`. Mỗi bài có `assignmentId`, `contestId`, `contestName`, `categoryId`, `categoryName`, `submissionId`, `title`, `description`, `imageUrl`, `width`, `height`, `submittedAt`, `status`. |
| `GET /api/v1/judge/submissions/{submissionId}/image` | Judge được phân công. Dùng bearer JWT khi tải `imageUrl`. | `image/png` đã loại metadata. |
| `POST /api/v1/judge/submissions/{submissionId}/evaluation` | Judge được phân công. Body có `scores: [{criterionId, score}]` và `comment` tùy chọn, tối đa 5.000 ký tự. Mỗi điểm nằm trong thang của tiêu chí. Gửi đủ một điểm cho mỗi tiêu chí khi cuộc thi ở trạng thái `JUDGING`. Phiếu đã khóa hoặc vòng chấm đã đóng trả `409`. | `evaluationId`, `submissionId`, `comment`, `scores`. |
| `POST /api/v1/judge/assignments/{assignmentId}/lock` | Judge sở hữu phân công, không cần body. Phiếu phải chấm đủ bài và tiêu chí để khóa | `assignmentId`, `lockedAt`, `alreadyLocked`. Gọi lại giữ nguyên thời điểm khóa. |
| `GET /api/v1/contests/{id}/scoreboard` | Organizer sở hữu cuộc thi | `entries`, `updatedAt`. Mỗi mục có `submissionId`, `submissionCode`, `title`, `categoryId`, `categoryName`, `judgeCount`, `scoreScale`, `negativeProofVerified`, `finalScore`, `rank`, `discrepancyFlag`, `scores`. Mỗi mục trong `scores` có `judgeId`, `judgeName`, `totalScore`, `submittedAt`. |

Bảng điểm xếp hạng riêng từng hạng mục. Đồng điểm dùng cùng hạng và bỏ qua các vị trí tương ứng, ví dụ 1, 1, 3. Bài thiếu phiếu hoàn chỉnh hoặc có cờ `DISCREPANCY_CONFLICT` có `finalScore` và `rank` bằng `null`. Còn cờ chênh lệch thì cập nhật trạng thái công bố trả `409`. Trường `negativeProofVerified` vẫn có giá trị `false` trong khi chờ tích hợp quy trình xác minh âm bản.

## 7. Truy vết SRS theo module

Bảng ánh xạ toàn bộ 43 UC về nơi mô tả chính. Khi nghiệm thu một UC, kiểm tra thêm BR, CR và màn hình tương ứng trong [SRS](../srs.md). Trình tự phụ thuộc nằm trong [kế hoạch Sprint 5](../progress/sprints.md#sprint-5--feature-complete).

| Module | UC chính |
| --- | --- |
| [01 Auth & RBAC](01-auth-and-rbac.md) | UC-01–05 |
| [02 Danh mục](02-analog-master-data.md) | UC-06–08 |
| [03 Cuộc thi](03-contest-lifecycle.md) | UC-11–17, UC-34 |
| [04 Logbook](04-film-logbook.md) | UC-35–36 |
| [05 Nộp bài và đối chứng](05-submission-and-proof.md) | UC-18, UC-21–23, UC-37–40 |
| [06 AI](06-ai-verification.md) | UC-09, UC-19–20 |
| [07 Chấm thi](07-blind-judging.md) | UC-24–25, UC-29–33 |
| [08 Công bố và triển lãm](08-archive-and-exhibition.md) | UC-26–27, UC-41–43 |
| [11 Audit, thông báo và báo cáo](11-cross-cutting-services.md) | UC-10, UC-28 |

Module 09 cung cấp quy ước API và DTO dùng chung. [Module 10](10-database-and-storage.md) cung cấp thiết kế dữ liệu và lưu trữ hỗ trợ các UC cần ảnh hoặc dữ liệu phân tích.
