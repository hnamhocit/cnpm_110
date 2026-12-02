# CINEGEN — Báo cáo tiến độ và checklist nghiệm thu nhóm

**Ngày cập nhật:** 02/12/2026 · Sprint 5

## 1. Tiến độ toàn nhóm

| Phạm vi | DONE | PARTIAL | TODO |
| --- | ---: | ---: | ---: |
| Backend | 34/43 (79,1%) | 9 | 0 |
| Toàn luồng | 25/43 (58,1%) | 18 | 0 |

DONE Backend không đồng nghĩa DONE toàn luồng. Số liệu UC lấy từ 43 hàng nghiệm thu bên dưới; chưa phải kết quả giảng viên xác nhận. Theo xác nhận trưởng nhóm ngày 02/12/2026, tiến độ task cá nhân Sprint 5 là 54/54 DONE; FPC-133 (nghiệm thu tích hợp) được theo dõi riêng.

| FR | Nhóm chức năng theo SRS | Backend đạt | Toàn luồng đạt |
| --- | --- | ---: | ---: |
| FR-01 | Xác thực và kiểm soát truy cập | 5/5 | 5/5 |
| FR-02 | Quản trị hệ thống và danh mục dữ liệu | 4/5 | 1/5 |
| FR-03 | Lập kế hoạch và cấu hình cuộc thi | 5/5 | 1/5 |
| FR-04 | Phân công giám khảo và đăng ký | 3/3 | 3/3 |
| FR-05 | Quản lý cuộn phim và frame | 2/2 | 0/2 |
| FR-06 | Nộp bài và theo dõi | 3/4 | 2/4 |
| FR-07 | Xác minh và kiểm duyệt bài | 4/4 | 2/4 |
| FR-08 | AI hỗ trợ xác minh và phân tích | 1/3 | 1/3 |
| FR-09 | Chấm và đánh giá | 2/7 | 7/7 |
| FR-10 | Công bố kết quả và kho lưu trữ | 5/5 | 3/5 |

## 2. Báo cáo đóng góp 6 thành viên

Module Owner chịu trách nhiệm theo dõi và nghiệm thu module, không mặc định là người viết toàn bộ code. Phân công lấy từ sprints.md. Theo xác nhận trưởng nhóm ngày 02/12/2026, toàn bộ task cá nhân Sprint 5 đã hoàn thành; số DONE dưới đây là tiến độ task, không thay thế trạng thái nghiệm thu UC.

| Thành viên | Module Owner | Backend/AI được giao (UC) | Web được giao (UC) | Mobile được giao (UC) | Sprint 5 DONE / tổng task |
| --- | --- | --- | --- | --- | ---: |
| Nam Nguyễn | M01, M03, M09 | 11, 12, 13, 14, 15, 16, 21, 22, 26, 27, 41 | — | — | 9/9 |
| Hà Đức Bình | M06, M10 | 09, 19, 20, 24, 25, 29, 31, 32, 33, 28 (AI/VERIFY) | — | — | 6/6 |
| Vĩ Nguyễn | M11 | — | 06, 07, 08, 09, 10, 11, 12, 13, 14, 19, 20, 21, 22, 26, 27, 28 | — | 8/8 |
| Phạm Tiến Thành Nhân | M07, M08 | — | 15, 16, 17, 24, 25, 29, 30, 31, 32, 33, 43 | — | 6/6 |
| Dương Nguyễn | M05 | 17, 34, 37, 39, 43 | 34, 37, 39, 41 | 34, 37, 39, 41, 43 | 12/12 |
| Huỳnh Trần Gia Bảo | M02, M04 | 06, 07, 08, 10, 35, 36, 38, 42 | 35, 36, 38, 42 | 06, 07, 08, 21, 35, 36, 38, 42 | 13/13 |

Ghi nhận bổ sung — Vĩ Nguyễn (M11): đã hoàn thành 8/8 FPC Sprint 5 được giao, gồm FPC-081, FPC-084, FPC-094, FPC-103, FPC-110, FPC-111, FPC-126 và FPC-128. UC-28 Toàn luồng được đánh giá DONE sau khi tích hợp dashboard thống kê và xuất báo cáo.

* Web có dấu `*` trong bảng nghiệm thu cần đối chiếu phạm vi SRS; Mobile INT chỉ tích hợp. UC-01–03 là phần chung; UC-04–05 do Nam thực hiện theo xác nhận trưởng nhóm. Cả năm UC đã nghiệm thu, không cộng lặp vào tổng dự án. FPC-133 là task cả nhóm, không tính vào mẫu số cá nhân.

### Ghi nhận nhóm chức năng xác thực và quản trị

| UC | Người thực hiện | Kết quả toàn luồng |
| --- | --- | --- |
| UC-01, UC-02, UC-03 | Cả nhóm phối hợp triển khai và tích hợp | DONE |
| UC-04, UC-05 | Nam Nguyễn — quản trị tài khoản và vai trò (Backend + Web Admin; Mobile N/A) | DONE |

Phân định UC-01–05 theo xác nhận cập nhật của trưởng nhóm ngày 26/11/2026; hồ sơ commit cá nhân của Nam vẫn lưu riêng. Không cộng lặp UC chung vào tổng dự án.

### Ghi nhận điều phối và trách nhiệm Sprint 5 — 02/12/2026

![Trao đổi và bảng phân công Sprint 5](evidence/sprint-5-assignment-chat.png)

![Quy định bàn giao và kiểm thử Sprint 5](evidence/sprint-5-handover-rules-chat.png)

**Nguyên tắc trách nhiệm:** Mỗi thành viên chịu trách nhiệm thực hiện, cập nhật tiến độ và báo cáo blocker của phần việc được giao. Trường hợp không thực hiện hoặc không cập nhật dù đã được phân công và nhắc nhở, cần ghi nhận riêng theo cá nhân và bằng chứng; không mặc định quy phần việc đó thành lỗi triển khai của trưởng nhóm. Trưởng nhóm vẫn chịu trách nhiệm điều phối, theo dõi, hỗ trợ xử lý blocker và nghiệm thu chung. Không kết luận cá nhân vi phạm chỉ vì chưa có dữ liệu cập nhật trong tài liệu này.

## 3. Checklist theo Module Owner và từng UC

Cột Backend/Web/Mobile là người phụ trách theo Sprint 5; riêng UC đã nghiệm thu dùng hồ sơ lịch sử nếu có. `—` không có task Mobile trong kế hoạch; `N/A` không áp dụng; `*` cần xác nhận phạm vi Web; `INT` chỉ tích hợp. Trạng thái sản phẩm và người phụ trách là hai thông tin khác nhau.

### M01 Authentication & RBAC — Owner: Nam

| UC | Chức năng | Backend / Web / Mobile | Backend đạt | Toàn luồng | GV đạt | GV chưa đạt |
| --- | --- | --- | --- | --- | --- | --- |
| UC-01 | Register / Login / Logout | Cả nhóm / Cả nhóm / Cả nhóm | DONE | DONE | | |
| UC-02 | Recover Password | Cả nhóm / Cả nhóm / Cả nhóm | DONE | DONE | | |
| UC-03 | View & Update Profile | Cả nhóm / Cả nhóm / Cả nhóm | DONE | DONE | | |
| UC-04 | Manage User Accounts | Nam / Nam / N/A | DONE | DONE | | |
| UC-05 | Manage Roles & Permissions | Nam / Nam / N/A | DONE | DONE | | |

| UC | Tiêu chí nghiệm thu |
| --- | --- |
| UC-01 | Đăng ký Participant bằng email duy nhất, xác minh email rồi đăng nhập bằng JWT. Từ chối email trùng và token phiên đã đăng xuất. (BR-01/04) |
| UC-02 | Yêu cầu khôi phục qua email, mở liên kết và đặt mật khẩu mới. Kiểm tra mật khẩu cũ bị từ chối. (SRS §2.2) |
| UC-03 | Xem và sửa hồ sơ, ảnh đại diện, mật khẩu của chính mình. Tải lại để kiểm tra dữ liệu đã lưu. (SRS §2.2, CR-01/03) |
| UC-04 | Admin tạo, xem, khóa và mở khóa tài khoản. API bảo vệ từ chối tài khoản bị khóa. Kiểm tra phiên cũ vẫn bị thu hồi sau mở khóa. (BR-02/04, M01) |
| UC-05 | Admin gán một trong 4 vai trò cố định. Kiểm tra quyền mới trên màn hình và API, kể cả thu hồi phiên cũ khi đổi vai trò. (BR-02, CR-03, M01) |

### M02 Analog Master Data — Owner: Bảo

| UC | Chức năng | Backend / Web / Mobile | Backend đạt | Toàn luồng | GV đạt | GV chưa đạt |
| --- | --- | --- | --- | --- | --- | --- |
| UC-06 | Manage Film Stock & Format Catalog | Bảo / Vĩ / Bảo (INT) | DONE | PARTIAL | | |
| UC-07 | Manage Camera & Lens Catalog | Bảo / Vĩ / Bảo (INT) | DONE | PARTIAL | | |
| UC-08 | Manage Film Lab Directory | Bảo / Vĩ / Bảo (INT) | DONE | PARTIAL | | |

| UC | Tiêu chí nghiệm thu |
| --- | --- |
| UC-06 | Admin tạo/sửa Film Stock với hãng, tên, ISO và loại phim. Vô hiệu hóa vẫn giữ dữ liệu lịch sử. (BR-02/03) |
| UC-07 | Admin tạo/sửa và tra cứu thân máy, ống kính. Kiểm tra dữ liệu dùng được khi khai báo thông số ảnh. (BR-02/22) |
| UC-08 | Admin tạo/sửa và tra cứu Lab tráng/quét phim. Kiểm tra Lab chọn được trong metadata. (BR-02/22) |

### M03 Contest Lifecycle — Owner: Nam

| UC | Chức năng | Backend / Web / Mobile | Backend đạt | Toàn luồng | GV đạt | GV chưa đạt |
| --- | --- | --- | --- | --- | --- | --- |
| UC-11 | Create / Duplicate Contest | Nam / Vĩ / — | DONE | PARTIAL | | |
| UC-12 | Update Contest Configuration | Nam / Vĩ / — | DONE | PARTIAL | | |
| UC-13 | Manage Contest Categories | Nam / Vĩ / — | DONE | PARTIAL | | |
| UC-14 | Configure Judging Criteria | Nam / Vĩ / — | DONE | PARTIAL | | |
| UC-15 | Manage Judging Rounds | Nam / Nhân / — | DONE | DONE | | |
| UC-16 | Assign Judges to Categories | Nam / Nhân / — | DONE | DONE | | |
| UC-17 | View Participant Registrations | Dương / Nhân / — | DONE | DONE | | |
| UC-34 | Browse & Register for Contests | Dương / Dương / Dương | DONE | DONE | | |

| UC | Tiêu chí nghiệm thu |
| --- | --- |
| UC-11 | Tạo cuộc thi với năm mốc hợp lệ. Sao chép hạng mục, tiêu chí, vòng, thể lệ và giải sang DRAFT có lịch mới. Kiểm tra bản sao trống đăng ký, bài, điểm và kết quả. (SRS §3, BR-08) |
| UC-12 | Sửa thông tin, hạn nộp và thể lệ khi cuộc thi chưa đóng. Từ chối lịch sai thứ tự: mở đăng ký, hạn nộp, bắt đầu chấm, kết thúc chấm, công bố. (BR-08) |
| UC-13 | Organizer thêm, sửa, kích hoạt/vô hiệu hóa hạng mục. Kiểm tra Participant chỉ đăng ký được hạng mục hợp lệ. (SRS §2.2–3) |
| UC-14 | Lưu tiêu chí và trọng số theo hạng mục. Chấp nhận tổng đúng 100% và báo MSG007 khi tổng sai. (BR-15) |
| UC-15 | Cấu hình một hoặc nhiều vòng chấm, thời hạn từng vòng và số bài đi tiếp. Mở lại để kiểm tra cấu hình đã lưu. (SRS §2.2, BR-14) |
| UC-16 | Phân công theo hạng mục/vòng, bảo đảm ít nhất một Judge hoạt động. Thử tài khoản có xung đột với vai trò Participant trong cùng cuộc thi. (BR-20/21) |
| UC-17 | Tìm và lọc đăng ký theo cuộc thi, hạng mục và trạng thái nộp. Kiểm tra phạm vi quyền Organizer. (SRS §2.2–3, CR-03) |
| UC-34 | Tìm cuộc thi đang mở, xem và chấp nhận thể lệ, đăng ký hạng mục hợp lệ. Thử đăng ký trùng, ngoài hạn và xung đột vai trò. (SRS §3, BR-08/21) |

### M04 Film Logbook — Owner: Bảo

| UC | Chức năng | Backend / Web / Mobile | Backend đạt | Toàn luồng | GV đạt | GV chưa đạt |
| --- | --- | --- | --- | --- | --- | --- |
| UC-35 | Manage Film Roll Log | Bảo / Bảo* / Bảo | DONE | PARTIAL | | |
| UC-36 | Manage Frame Metadata | Bảo / Bảo* / Bảo | DONE | PARTIAL | | |

| UC | Tiêu chí nghiệm thu |
| --- | --- |
| UC-35 | Tạo và quản lý cuộn của mình với tên phim, khổ, ISO, máy, ngày lắp và Lab. Kiểm tra tài khoản khác bị chặn truy cập. (SRS §2.2–3, CR-03) |
| UC-36 | Lưu ống kính, địa điểm, phơi sáng nếu có. Từ chối số frame không nguyên dương hoặc trùng trong cuộn; chấp nhận số hợp lệ theo BR-23. (SRS §2.2, BR-23) |

### M05 Submission & Proof — Owner: Dương

| UC | Chức năng | Backend / Web / Mobile | Backend đạt | Toàn luồng | GV đạt | GV chưa đạt |
| --- | --- | --- | --- | --- | --- | --- |
| UC-18 | View Submission Queue | Nam / Vĩ / — | DONE | DONE | | |
| UC-21 | Request Negative / Contact Sheet Proof | Nam / Vĩ / Bảo (INT) | DONE | PARTIAL | | |
| UC-22 | Verify & Approve Submission | Nam / Vĩ / — | DONE | PARTIAL | | |
| UC-23 | Disqualify / Reject Submission | Nam / Vĩ / — | DONE | DONE | | |
| UC-37 | Submit Film Photograph | Dương / Dương* / Dương | PARTIAL | PARTIAL | | |
| UC-38 | Upload Negative / Contact Sheet Proof | Bảo / Bảo* / Bảo | DONE | PARTIAL | | |
| UC-39 | Edit / Withdraw Submission | Dương / Dương / Dương | DONE | DONE | | |
| UC-40 | Track Submission Status | Nam hỗ trợ; chủ API chưa xác minh / Chưa xác minh / Dương | DONE | DONE | | |

| UC | Tiêu chí nghiệm thu |
| --- | --- |
| UC-18 | Mở hàng đợi cuộc thi thuộc quyền. Đối chiếu danh sách bài, trạng thái kiểm duyệt và nhãn cảnh báo AI. (SRS §2.2, CR-03) |
| UC-21 | Organizer gửi yêu cầu âm bản hoặc contact sheet với hạn do mình đặt. Kiểm tra thí sinh thấy hạn đúng và Organizer xử lý thủ công khi quá hạn. (BR-06/19) |
| UC-22 | Duyệt bài đạt chuẩn kỹ thuật vào danh sách chấm. Thử bài yêu cầu đối chứng và xác nhận hệ thống chỉ cho duyệt sau xác minh. (BR-06/07/09) |
| UC-23 | Organizer loại bài vi phạm. Thiếu lý do thì bị chặn; khi thành công kiểm tra trạng thái và AuditLog. (BR-18, CR-04) |
| UC-37 | Nộp ảnh đúng chuẩn, đủ metadata/tuyên ngôn, gắn đăng ký và cuộn/frame thuộc quyền. Thử quá hạn, quá số bài, trùng cuộn/frame và thiếu đối chứng bắt buộc. (BR-05–08/22–24) |
| UC-38 | Tải âm bản hoặc contact sheet cho bài của mình. Kiểm tra Organizer có quyền xem đúng bằng chứng. Quá hạn do Organizer xử lý thủ công. (BR-06/19, CR-03) |
| UC-39 | Sửa thông số hoặc rút bài khi còn hạn và chưa vào chấm. Thử cả hai điều kiện chặn. Nếu thay ảnh, bài trở lại kiểm duyệt. (SRS §3, BR-08/24) |
| UC-40 | Mở và làm mới bài của mình sau thay đổi kiểm duyệt. Đối chiếu trạng thái mới với dữ liệu lưu và thử truy cập bài người khác. (SRS §2.2–3, CR-03) |

### M06 AI Verification — Owner: Bình

| UC | Chức năng | Backend / Web / Mobile | Backend đạt | Toàn luồng | GV đạt | GV chưa đạt |
| --- | --- | --- | --- | --- | --- | --- |
| UC-09 | Configure AI Thresholds | Bình / Vĩ / — | PARTIAL | PARTIAL | | |
| UC-19 | Trigger AI Verification Scan | Bình / Vĩ / — | PARTIAL | PARTIAL | | |
| UC-20 | Review AI Flagged Submissions | Bình / Vĩ / — | PARTIAL | PARTIAL | | |

| UC | Tiêu chí nghiệm thu |
| --- | --- |
| UC-09 | Admin cấu hình ngưỡng cảnh báo ảnh tạo sinh và tương đồng. Dùng ảnh đại diện kiểm tra kết quả hai phía của ngưỡng. (BR-09/10) |
| UC-19 | Organizer kích hoạt quét từng bài và hàng loạt. Kiểm tra xử lý nền cho trùng ảnh, ảnh AI và gợi ý thẻ. (BR-09–11, SRS §5) |
| UC-20 | Xem điểm AI, điểm tương đồng và ảnh khớp theo quyền. Đối chiếu ảnh thi với bằng chứng cạnh nhau. Organizer quyết định và ghi lý do khi gỡ cờ. (BR-09/10/18) |

### M07 Blind Judging — Owner: Nhân

| UC | Chức năng | Backend / Web / Mobile | Backend đạt | Toàn luồng | GV đạt | GV chưa đạt |
| --- | --- | --- | --- | --- | --- | --- |
| UC-24 | Monitor Judging Progress | Bình / Nhân / — | DONE | DONE | | |
| UC-25 | Finalize Judging Round | Bình / Nhân / — | PARTIAL | DONE | | |
| UC-29 | View Assigned Submissions | Bình / Nhân / — | PARTIAL | DONE | | |
| UC-30 | Inspect High-Res Image & Film Metadata | DONE (chủ API chưa xác minh) / Nhân / — | DONE | DONE | | |
| UC-31 | Score & Comment on Submission | Bình / Nhân / — | PARTIAL | DONE | | |
| UC-32 | Update Evaluation Score | Bình / Nhân / — | PARTIAL | DONE | | |
| UC-33 | Lock & Confirm Final Evaluations | Bình / Nhân / — | PARTIAL | DONE | | |

| UC | Tiêu chí nghiệm thu |
| --- | --- |
| UC-24 | Theo từng vòng và Judge, đối chiếu số bài được giao, số bài đã chấm và trạng thái xác nhận điểm. (SRS §2.2) |
| UC-25 | Thử chốt khi còn phiếu bắt buộc chưa xác nhận. Khi đủ, khóa vòng, xếp theo điểm trung bình có trọng số và chọn đúng số bài đi tiếp. (BR-14/25) |
| UC-29 | Judge chỉ thấy bài được giao. Kiểm tra cả UI lẫn phản hồi API đều ẩn tên, email, avatar, ID và dữ liệu định danh tác giả. (BR-12, CR-03) |
| UC-30 | Judge phóng to ảnh scan độ phân giải cao và xem metadata chụp/tráng/scan. Kiểm tra ảnh và dữ liệu giữ ẩn danh. (SRS §2.2–3, BR-12) |
| UC-31 | Chấm theo từng tiêu chí và lưu nhận xét. Đối chiếu tổng điểm có trọng số. Thử xem điểm/nhận xét của Judge khác trước khi vòng kết thúc. (BR-13/15) |
| UC-32 | Sửa điểm và nhận xét trước khi khóa, kiểm tra lưu vết cập nhật. Thử sửa lại sau khóa và xác nhận bị từ chối. (SRS §2.2, CR-04) |
| UC-33 | Judge xác nhận hoàn tất và khóa phiếu cá nhân cho vòng được giao. Kiểm tra trạng thái đã khóa và chặn thay đổi tiếp theo. (SRS §2.2–3) |

### M08 Archive & Exhibition — Owner: Nhân

| UC | Chức năng | Backend / Web / Mobile | Backend đạt | Toàn luồng | GV đạt | GV chưa đạt |
| --- | --- | --- | --- | --- | --- | --- |
| UC-26 | Approve & Publish Results | Nam / Vĩ / — | DONE | PARTIAL | | |
| UC-27 | Manage Digital Archive & Exhibition | Nam / Vĩ / — | DONE | DONE | | |
| UC-41 | View Contest Results & Judge Feedback | Nam / Dương / Dương | DONE | DONE | | |
| UC-42 | Manage Personal Film Portfolio | Bảo / Bảo* / Bảo | DONE | PARTIAL | | |
| UC-43 | Explore Digital Archive & Gallery | Dương / Nhân / Dương | DONE | DONE | | |

| UC | Tiêu chí nghiệm thu |
| --- | --- |
| UC-26 | Công bố thứ hạng và giải từ vòng cuối đã chốt với đủ đối chứng theo thể lệ. Làm tròn hai chữ số, ghi lý do khi đồng điểm và thử sửa sau công bố. (BR-06/16/25) |
| UC-27 | Chọn tác phẩm đưa vào triển lãm. Kiểm tra bản công khai tối ưu có bản quyền và bản gốc độ phân giải cao vẫn riêng tư. (BR-17) |
| UC-41 | Participant xem kết quả chung cuộc, điểm trung bình và nhận xét cho bài của mình sau công bố. Thử truy cập phản hồi của tài khoản khác. (SRS §2.2–3, CR-03) |
| UC-42 | Mở portfolio cá nhân và đối chiếu tác phẩm với lịch sử nộp bài, kết quả tương ứng. Kiểm tra phạm vi tài khoản. (SRS §2.2–3, CR-03) |
| UC-43 | Khách xem kho ảnh đã công bố và lọc theo phim, máy, năm. Kiểm tra bài chưa công bố và ảnh gốc được bảo vệ. (SRS §2.2–3, BR-17) |

### M09 Shared API Contracts — Owner: Nam

Không có UC riêng. Nghiệm thu kỹ thuật tại mục 4.

### M10 Database Schema & Cloud Storage — Owner: Bình

Không có UC riêng. Nghiệm thu kỹ thuật tại mục 4.

### M11 Cross-Cutting Services — Owner: Vĩ

| UC | Chức năng | Backend / Web / Mobile | Backend đạt | Toàn luồng | GV đạt | GV chưa đạt |
| --- | --- | --- | --- | --- | --- | --- |
| UC-10 | View System Audit Logs | Bảo / Vĩ / — | DONE | DONE | | |
| UC-28 | Export Contest Analytics Report | DONE; Bình (AI/VERIFY) / Vĩ / — | DONE | DONE | | |

| UC | Tiêu chí nghiệm thu |
| --- | --- |
| UC-10 | Admin tra cứu nhật ký thao tác nhạy cảm. Kiểm tra người thực hiện, thời điểm, hành động, dữ liệu cũ/mới và lý do. (BR-18, CR-04) |
| UC-28 | Organizer xem thống kê DB theo cuộc thi/hạng mục và xuất báo cáo. Kiểm tra AI chỉ nhận số liệu tổng hợp không định danh và số liệu/xuất vẫn dùng được khi AI lỗi. (SRS §3) |

### Theo dõi sai khác route và SRS — FPC-133

- FPC-130 đã đồng bộ 139 operation mounted và 6 operation planned với Hono/OpenAPI.
- Chưa nghiệm thu toàn bộ: đăng ký chưa kiểm tra cửa sổ thời gian BR-08; GET registrations chưa giới hạn Organizer theo quyền sở hữu; AI scan chưa giới hạn Organizer theo quyền sở hữu; frame logbook đang áp giới hạn theo format trái với SRS BR-23.
- Giữ FPC-133 ở TODO đến khi xử lý các sai khác và chạy nghiệm thu 43 UC cùng 5 core flows. Các trạng thái task cá nhân Sprint 5 vẫn 54/54 DONE theo xác nhận trưởng nhóm.

## 4. Nghiệm thu kỹ thuật và AI

| Task | Owner / người thực hiện | Trạng thái | Còn lại |
| --- | --- | --- | --- |
| FPC-129 | Bình | DONE | Hoàn tất theo xác nhận trưởng nhóm ngày 02/12/2026; checklist chưa đính kèm bảng metric ảnh thật/AI. |
| FPC-130 | Nam | DONE | Đã đối chiếu OpenAPI với route Hono, cập nhật DTO, quyền, validation và đánh dấu trạng thái mount. |
| FPC-131 | Bình | DONE | Hoàn tất theo xác nhận trưởng nhóm ngày 02/12/2026; database trong apps/api/.env có đủ bảng registration/frame và các cột logbook sau migration. |
| FPC-132 | Nam | DONE | Email/proof/retry/audit dùng chung có E1/E3; client/audit đọc/đồng điểm thuộc các task khác. |
| FPC-134 | Nam | DONE | Seed/smoke có E2; fixture demo hiện không có trong database cấu hình (0 registration/0 submission cho ID fixture khi kiểm tra ngày 02/12). |
| FPC-133 | Cả nhóm | TODO | Nghiệm thu 43 UC và 5 core flows. |

### Bằng chứng kiểm thử

#### Bộ dữ liệu Lifecycle — 27/11/2026

Phục vụ UC-11–17/34 (BR-08/15/20/21), tách biệt bộ Acceptance dùng cho công bố kết quả/triển lãm. ID cố định xuất từ `lifecycleIds` trong [seed-lifecycle.ts](../../apps/api/src/db/seed/lifecycle.ts).

| Mã | Dữ liệu |
| --- | --- |
| O1, O2 | Hai Organizer; O1 quản lý C1/C2/C3, O2 không có quyền quản lý C1 |
| J1, J2 | Hai Judge được phân công CAT1 trong cả R1 và R2 |
| P1, P2 | Hai Participant chưa đăng ký, sẵn sàng thử luồng đăng ký |
| C1 | OPEN, đang trong hạn đăng ký/nộp bài khi khởi tạo seed |
| C2 | UNDER_REVIEW, đã hết hạn đăng ký/nộp bài |
| C3 | DRAFT, lịch trong tương lai |
| CAT1, CAT2 | Hai hạng mục của C1: hoạt động / vô hiệu hóa |
| R1, R2 | Sơ khảo và chung khảo cùng C1, chưa bắt đầu/khóa |
| K1, K2, K3 | Tiêu chí CAT1 có trọng số 40%, 30%, 30% |

Tài khoản: `lifecycle.o1@example.com`, `lifecycle.o2@example.com`, `lifecycle.j1@example.com`, `lifecycle.j2@example.com`, `lifecycle.p1@example.com`, `lifecycle.p2@example.com`; mật khẩu `password123`, đã xác minh email.

Chạy `bun --filter api db:seed:lifecycle` với `DATABASE_URL` trỏ database local đã migrate. Migration/seed thường trên local cũng tự thêm bộ này; nhánh seed Acceptance giữ nguyên, có thể gọi lệnh Lifecycle riêng nếu cần. Chạy lại không ghi đè trạng thái đã thao tác nghiệm thu; lịch tính tương đối tại lần tạo đầu tiên.

Đã kiểm thử trên `cinegen_lifecycle_verify_20261127`: 3 test, 33 assertions đạt trong [lifecycle-seed.integration.test.ts](../../apps/api/tests/lifecycle-seed.integration.test.ts), gồm lịch/trạng thái, tài khoản/vai trò, hạng mục, trọng số, phân công hai vòng và chạy lại không ghi đè. TypeScript API đạt. Đã chạy lại `bun --filter api db:seed:lifecycle` thành công trên `DATABASE_URL` hiện tại trong `apps/api/.env`: bộ Lifecycle đã tồn tại, giữ nguyên dữ liệu. Log in riêng từng tài khoản O1/O2/J1/J2/P1/P2 với vai trò, email, mật khẩu lúc khởi tạo và mục đích sử dụng; đồng thời đọc trạng thái, lịch, hạng mục, vòng và trọng số hiện tại từ database.

| Mã | Bằng chứng | Kết quả gần nhất |
| --- | --- | --- |
| E1 | [Integration Backend và audit](../../apps/api/tests/organizer-usecases.integration.test.ts) | 16 test, 120 assertions đạt. Ca gửi SMTP thật chạy riêng. |
| E2 | [Seed và API smoke test](../../apps/api/tests/acceptance-seed.integration.test.ts) | 9 test, 91 assertions đạt. Registration/Frame chưa thể nghiệm thu. |
| E3 | SMTP thật và luồng tự gửi | Email proof đã xác nhận trong hộp thư test. Worker tự xử lý request proof và retry, không cần lệnh gửi. |

39 test API hiện có, TypeScript API/Web, kiểm tra migration và diff đã đạt. E1/E2 bao phủ các ca ghi trong checklist, chưa xác nhận toàn bộ tổ hợp lỗi và concurrency. Những UC DONE từ trước giữ theo hồ sơ nghiệm thu nhóm.

Chi tiết ca kiểm thử kỹ thuật Nam: [nam-nguyen-evidence.md](nam-nguyen-evidence.md).

## 5. Kết quả kiểm tra của giảng viên

Chỉ cộng 43 hàng UC ở mục 3. Các mục kỹ thuật không cộng thêm vào tổng UC.

| Đạt | Chưa đạt | Chưa kiểm tra | Tổng |
| --- | --- | --- | --- |
| | | | 43 |

| Nội dung | Ghi nhận |
| --- | --- |
| Nhận xét và yêu cầu bổ sung | |
| Kết luận nghiệm thu | |
| Ngày kiểm tra | |
| Chữ ký giảng viên | |

### Sửa metadata migration — 27/11/2026

Đã giải quyết merge conflict trong `_journal.json` và `0006_snapshot.json`. Journal giữ cả migration audit/email và catalog theo thứ tự thời gian, giữ nguyên tên SQL và timestamp. Snapshot hợp nhất catalog với các bảng audit, notification và exhibition. `db:check` đạt, Drizzle đọc được đủ 8 migration. Đã áp dụng migration còn thiếu thành công trên database hiện tại trong `apps/api/.env`, giữ dữ liệu hiện có. Không chạy `db:reset`.

### UC-01 · Refresh phiên Web — 27/11/2026

Theo Module 01, access token 15 phút và refresh token 7 ngày. Hai route BFF `/api/auth/me` và `/api/auth/session` nay dùng chung một lần rotation khi nhận đồng thời cùng refresh token trong một process Web. Mỗi response tự cập nhật cookie của request tương ứng. Backend vẫn từ chối token đã thu hồi. Lỗi kết nối/service trả 502 thay vì bị nuốt và đổi thành “Not authenticated”. TypeScript Web đạt; 2 test với 6 assertions đạt cho gộp request đồng thời và phân biệt lỗi dịch vụ/token hết hạn. Chưa xác nhận phiên trong ảnh với DB hoặc trình duyệt của người dùng. Cơ chế gộp request hiện chỉ áp dụng trong cùng process Web.


### Seed checklist chấm thi 5 → 3 — 27/11/2026

- Lệnh: `bun --filter api db:seed:judging` (chạy thủ công, không tự tạo lại tiến độ khi API khởi động).
- Đã chạy trên database `cinegen_demo` lấy từ `apps/api/.env`. Cuộc thi `CINEGEN · Test chấm thi 5 → 3`, ID `de000000-0000-4000-8000-000000000001`.
- Tái sử dụng Organizer `organizer.test@example.com`, Judge `lifecycle.j1@example.com`, `lifecycle.j2@example.com`, Participant `participant.test@example.com` và `participant.demo{2..5}@example.com`. Đã xác minh mật khẩu demo hiện tại `password123`, không đổi mật khẩu hoặc thông tin tài khoản.
- Tại lần chạy seed ngày 27/11: một hạng mục, bốn tiêu chí 25% (tổng 1.0000), năm đăng ký/năm bài APPROVED/năm metadata kèm roll và frame. R1 đang mở, chọn ba bài; R2 chưa mở, chung khảo. Hai Judge được phân công cả hai vòng. Không có điểm giả lập để người kiểm thử tự chấm. Kiểm tra lại database cấu hình ngày 02/12 cho thấy fixture này hiện không tồn tại (0 đăng ký/0 bài); chưa chạy lại seed.
- Lịch tương đối lúc khởi tạo: R1 từ -2 đến +14 ngày; R2 từ +15 đến +30 ngày (12/12–27/12/2026 ở lần chạy này). Muốn test chuyển vòng ngay cần điều chỉnh lịch R2 phù hợp sau khi chốt R1; seed không bỏ kiểm tra cửa sổ thời gian của service.
- Ảnh tái sử dụng file fixture JPEG local, đã đọc lại qua storage service và xác minh cạnh ngắn ≥2000 px. File đối chứng dùng lại ảnh fixture để mô phỏng trạng thái verified; không phải âm bản/contact sheet thật. Moderation log và mô tả cuộc thi ghi rõ giới hạn này. Không chạy AI hay khẳng định xác minh tác phẩm thực tế.
- Khởi động R1 qua `startJudgingRound` thật; `getAssignedSubmissions` trả năm bài cho mỗi Judge. Chạy seed lần hai vẫn năm bài, giữ tiến độ. Kiểm tra trực tiếp DB ngày 27/11: năm Participant, năm proof verified, hai assignment mỗi vòng, R1 started/unlocked, R2 unstarted/unlocked. Ngày 02/12 xác nhận schema vẫn có bảng registration/frame và cột logbook; fixture không còn trong DB. TypeScript API đạt.
- Phát hiện schema code chưa có migration cho `contest_registrations`/`frame_logs` và film logbook mới. Migration `0008_salty_human_cannonball.sql` đã áp dụng thành công trên database cấu hình ngày 27/11: giữ tên phim/ISO cũ bằng rename, điền ISO thực tế từ ISO cũ và ngày load còn thiếu từ ngày tạo UTC, thêm các bảng/cột/index/FK. Không xóa bản ghi. Seed acceptance đã cập nhật theo schema film roll mới để TypeScript đạt. Kiểm tra bổ sung ngày 02/12 trên đúng database `cinegen_demo`: bảng registration/frame và cột logbook tồn tại; fixture demo chấm thi hiện không có (0 đăng ký/0 submission cho ID fixture).

### UC-16 · Tên giám khảo trong phân công — 27/11/2026

Xác định phạm vi: backend Nam (commit `7157fd0`, Hoang Nam, FPC-085); Web Nhân (commit `5e49e4d`, XDamDaddyX, FPC-86; khớp bảng phân công Sprint 5). Web Judges gọi API thật để lấy cuộc thi, hạng mục, vòng và phân công; POST phân công thật. Không dùng mock trong trang này. `—`, UUID hạng mục và `ASSIGNED` là các giá trị dự phòng ở UI; lỗi tải bị biến thành danh sách rỗng. UI vẫn yêu cầu nhập Judge UUID, không đọc trạng thái vòng để vô hiệu hóa phân công.

Theo yêu cầu chỉ sửa backend của Nam: bổ sung `judgeName`, `judgeEmail`, `categoryName` từ DB vào GET phân công theo vòng, giữ các ID cũ, cập nhật hợp đồng Module 09/OpenAPI bằng DTO `RoundJudgeDetails` cho GET. Không thay đổi POST hoặc Web; không bỏ khóa phân công sau khi mở vòng. Liên hệ UC-16, BR-02/20/21; tên/email chỉ trả qua route Organizer sở hữu cuộc thi, không qua DTO Judge ẩn danh.

Xác minh trên DB cấu hình trong `.env`: service trả đủ hai giám khảo với tên/email/hạng mục ở cả R1/R2; Organizer khác bị 403. TypeScript API đạt. Chưa kiểm tra lại trình duyệt hoặc response HTTP từ process API đang chạy của người dùng.

### Portal contest list and navigation — 2026-11-28
- UC-11/12/15/17/24; BR-02/08: display existing contest DTO fields in a responsive, horizontally scrollable table with registration, submission, judging and publication milestones, code/theme where present, Vietnamese statuses and shared shadcn buttons. No business rules or API changes.
- Group contest list, judges, rounds, registrations and judging progress under a keyboard-accessible expandable menu; only the selected child has aria-current and active styling.
- Add API pagination and explicitly page-scoped name/code/theme search and normalized status filter.
- Validation: 18 existing contest utility/config tests pass; targeted Biome passes. Full web TypeScript check blocked by three pre-existing fetch mock casts missing Bun fetch.preconnect in src/lib/refresh-session.test.ts. Browser visual verification not performed.

- Portal status filter follow-up: replace native select with existing shared shadcn/Radix DropdownMenu radio items and Button trigger; preserve filter behavior and keyboard selection. Targeted Biome check passes.


### Shared client user session — 2026-11-28
- UC-01/03/05, BR-02/04: activate existing Zustand user store for Header, Navbar, Sidebar, contest pages, reports, users and master-data role lookup; one shared in-flight /api/auth/me request and five-minute memory cache, including anonymous state. Revalidate on consumer mount/window focus after cache expiry. No persistent user storage.
- Invalidate user on login, logout and unrecoverable API 401; refresh after profile save. Revision guard prevents in-flight responses from restoring a signed-out user. Backend authorization remains authoritative.
- Validation: 9 session/store and portal auth tests pass, covering concurrent fetch deduplication, navigation cache reuse, logout race, expiry/401 and transient retry. TypeScript reports only the existing three fetch.preconnect mock errors in refresh-session.test.ts. Broader Biome still reports existing accessibility/dependency issues in touched legacy forms/pages; core session store/hook passes. Browser network verification not performed.

- Portal account menu readability (UC-03, BR-02): show user name as primary trigger text, Vietnamese role beneath, name-based avatar initials, and readable name/email/role in the dropdown. Remove assumed Organizer identity while user loads. Shared UI components retained. Targeted Biome passes; no browser visual verification.

- Develop integration: preserve upstream duplicate-contest action and submission navigation within the collapsed contest group. Post-merge: 27 tests pass and changed UI components pass Biome. Upstream fixes the old refresh-session test casts; full TypeScript now reports upstream judging-progress references to missing judgeEmail/progressPercent on JudgeProgressItem.

- UC-24 judging progress TypeScript follow-up: declare optional judgeEmail/progressPercent fields used by the reminder composer; calculate percentage from scored/assigned counts when omitted. Current progress API omits email, so composer recipient remains blank for manual entry. No API change. Web check-types passes, 14 judging-progress tests pass, targeted Biome passes.
