# PPJ101 · Nguyên lý lập trình với Java

[Học trực tuyến](https://thanhtuanfptse05.github.io/PPJ101-theory/) · [Thử bài vòng lặp](https://thanhtuanfptse05.github.io/PPJ101-theory/bai/v1-5-1.html)

Mỗi bài có một mục **Thử ngay**. Hãy đoán màn hình sẽ in gì, xem từng bước, rồi thử đổi dòng được chỉ ra. Bạn có thể tải bản gốc hoặc bản sửa và chạy bằng `java Main.java` trên JDK 21. Tính năng đoán kết quả so chữ bạn nhập với kết quả đã chạy thử. Trình duyệt không chạy Java và không gửi câu trả lời đi đâu.

## Mỗi bài có gì

1. **Thử ngay**: một chương trình ngắn, đoán kết quả rồi đổi một dòng.
2. **Lý thuyết**: mỗi mục có chương trình chạy được, kết quả thật và chỗ hay viết sai kèm thông báo lỗi của `javac`.
3. **Chạy từng dòng**: nút trên mỗi chương trình, xem biến, các khung lời gọi và màn hình đổi sau từng dòng.
4. **Đọc thêm code có lời giải** và **Bài tập tự viết code** có gợi ý, lời giải.
5. Câu tự kiểm tra, bảng tra nhanh, thuật ngữ.

## Thêm hoặc sửa ví dụ

Viết chương trình đầy đủ trong khối ` ```java run `, đặt khối ` ```text ` ghi kết quả ngay sau. Có nhập bàn phím thì viết ` ```java run in="3|40" ` (mỗi dấu `|` là một dòng). Đoạn cố ý lỗi biên dịch dùng ` ```java bad `, đoạn Python dùng ` ```python run `. Sau đó chạy:

```powershell
npm run runs
npm run build
```

`npm run runs` chạy thật các chương trình mới bằng JDK 21, ghi vết từng dòng vào `content/_runs/` và báo lỗi nếu kết quả khác bài. `npm run check:runs` chạy lại tất cả (vài phút).

Khi cập nhật nội dung, giữ mục mở đầu trước khối tóm tắt, gồm một khối Java, kết quả gốc, câu hướng dẫn đổi một đoạn duy nhất trên một dòng và kết quả sau khi đổi. Dùng `npm run check:practice` để biên dịch và chạy cả hai bản cho 55 bài.

Website học bằng tiếng Việt theo syllabus FPT University ID14752, phê duyệt27/11/2026. Nội dung Java21, thuật toán, mô hình máy, kiểm thử, lớp/ArrayList, workshop và dự án. Bài tập và hình được biên soạn mới; không phải đề kiểm tra chính thức.

Mở [dist/index.html](dist/index.html) sau khi build. Có tìm kiếm không dấu, sáng/tối, mục lục, lời giải thu gọn, tiến độ lưu trên máy, bảng quy tắc, thuật ngữ và bản đồ ôn thi. Website đầu ra chỉ HTML/CSS/JS/SVG, không cần backend và không cần gọi mạng để học.

## Chạy trên máy

Cần Node.js22 trở lên cho bộ thư viện hiện tại, JDK21 (`java` và `javac` trongPATH) để kiểm các ví dụ; Python3 để kiểm workshop và chạy server xem thử. Người xem website đã build không cần các công cụ này.

```powershell
npm ci
npm run verify
npm run build
npm run audit
npm run serve
```

Mở **http://localhost:8765**. Hoặc mở thẳng `dist/index.html`; tìm kiếm dùng chỉ mụcJS nên cũng chạy bằng `file://`. Tiến độ lưu theo trình duyệt/origin, không đồng bộ giữa thiết bị. Xóa dữ liệu trình duyệt sẽ mất tiến độ.

`npm run verify` chạy Java thật và các kiểm tra bổ sung package, Javadoc, console, Java–Python. `npm run build` sinh mọi hình rồi build ở chế độstrict. `npm run audit` kiểm độ phủ, cấu trúc, wiki link, file và anchor trong đầu ra. Không dùng các script `author-*` để build thông thường: chúng là bản thảo biên soạn và có thể ghi đè bài đã rà soát; nguồn chuẩn là Markdown và `.verify.js` hiện tại.

## Cấu trúc

Code được định dạng bằng `npm run format:code` (build cũng tự chạy): xuống dòng, thụt lề4 khoảng trắng, giữ nguyên tokenJava. Tô màu được render thành HTML lúc build, có màu sáng/tối và không cần CDN. `node scripts/check-code-display.cjs` kiểm nội dung và định dạng mọi khối code trong bản build.

- `content/_course.js`, `course-data.cjs`: danh mục, buổi, CLO, điểm và phạm vi đánh giá.
- `content/v1/ch*/`: bàiMarkdown, kiểm chứng `.verify.js`, hình khai báo `.fig.js` vàSVG.
- `content/_runs/`: kết quả và vết từng dòng của mọi chương trình mẫu, sinh tự động.
- `content/_inventory/`: checklist từng bài và nguồn đối chiếu.
- `content/_conventions.md`: quy ước Java21, mô hình bộ nhớ và thuật ngữ.
- `tools/`, `site/`: bộ dựng website và tài nguyên tĩnh.
- `dist/`: website đã build; đượcgitignore vìActions tự build lại.
- `PLAN.md`: quyết định, bất thường và tiến độ; `COVERAGE.md`: đối chiếu60 buổi.
- `VALIDATION.md`, `audit-results.json`: kết quả kiểm tra bàn giao.
- `syllabus-original.txt`: bản syllabus người dùng cung cấp.

Mã mẫu ghi “đặt trongmain” cần được đặt trong `public static void main(String[] args)` của lớpDemo. Thành viên lớp đặt ngoài main. Ví dụ lỗi compile/runtime được ghi rõ để người học phân loại, không phải chương trình thành công.

## Đẩy lên GitHub Pages

Repository triển khai: [thanhtuanfptse05/PPJ101-theory](https://github.com/thanhtuanfptse05/PPJ101-theory). Các lệnh dưới dùng khi tự đẩy dự án sang repository mới.

```powershell
git init
git add .
git commit -m "Build PPJ101 theory website"
git branch -M main
git remote add origin https://github.com/<tai-khoan>/<ten-repo>.git
git push -u origin main
```

Trong repository, vào **Settings → Pages → Build and deployment → Source → GitHub Actions**. Workflow có sẵn tại `.github/workflows/deploy.yml`, càiNode/JDK21, chạyverify rồibuild và đăng `dist/`. Xem kết quả ởtabActions. URL: `https://<tai-khoan>.github.io/<ten-repo>/`. Đường dẫn tương đối nên không cần chỉnhbaseURL.

Các bước chọn nguồn xuất bản và quyền workflow đã đối chiếu [GitHub Docs về Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

Nếu dùng cách nhánh, chạy `npm run build:docs`, commit thư mục `docs/`, chọn **Deploy from a branch → main → /docs**. Chọn một cách triển khai để tránh nhầm bản build.

## Nguồn và phạm vi chưa xác định

Nội dung tự viết, đối chiếu [Javanotes9](https://math.hws.edu/javanotes/) (CC BY-NC-SA4.0), [Think Java2e](https://greenteapress.com/wp/think-java-2e/) (CC BY-NC-SA3.0), [MOOC.fi](https://java-programming.mooc.fi/), [Principled Programming](https://www.cs.cornell.edu/info/people/tt/Principled_Programming.html), [JavaSE21](https://docs.oracle.com/en/java/javase/21/) và [Python docs](https://docs.python.org/3/). Từng bài ghi URL cụ thể. Không tải ảnh ngoài hoặc sao chép ví dụ sách. Không sử dụng bản lậu của giáo trình bổ sung.

Syllabus có nhãnCP2/CP3/CP5 mâu thuẫn, Lab2 trước chương lớp và chênh thời lượng trình bày dự án. Bản gốc không kèm worksheet, rubric, test chính thức hoặc quy tắc gộp điểm con; website nêu rõ giới hạn, không giả định thay giảng viên. Xem `PLAN.md` và `VALIDATION.md`.
