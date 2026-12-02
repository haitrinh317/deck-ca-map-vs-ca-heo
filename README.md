# Cá Mập vs Cá Heo — Deck bài giảng online

Deck HTML cho buổi học online "Cá Mập vs Cá Heo: Đại chiến siêu năng lực đại dương" (học sinh 8–12 tuổi), dạy qua Google Meet.

Tác giả: **Chú Chình** · [haitrinh.org](https://haitrinh.org)

## Mở deck

Mở `deck-ca-map-vs-ca-heo-v3.html` (hoặc `index.html`) bằng Chrome. Nên chạy qua một server tĩnh để video và nhạc chạy ổn định:

```bash
python3 -m http.server 8000
```

rồi vào `http://localhost:8000/`.

## Phím tắt

| Phím | Việc |
| --- | --- |
| → / Space / PageDown | Bước hoặc slide tiếp |
| ← / PageUp / Backspace | Lùi lại |
| Home / End | Slide đầu / cuối |
| F | Toàn màn hình |
| P | Màn hình người dạy (ghi chú) |
| G | Nhảy tới slide |
| B | Bật/tắt nhạc nền |
| M | Bật/tắt âm thanh hiệu ứng |
| H | Bật/tắt hiệu ứng chuyển động |
| T | Tiếng "ting" |
| Space (slide video) | Phát / dừng video |

Khi chia sẻ trên Meet, chọn chia sẻ **tab Chrome** và bật chia sẻ âm thanh của tab.

## Nội dung

- `deck-ca-map-vs-ca-heo-v3.html` — deck chính
- `tokens-ca-map-vs-ca-heo.css` — màu, font dùng chung
- `images/` — ảnh, video, nhạc nền deck dùng
- `mo-hinh-3d/` — mô hình 3D cá mập & cá heo (slide 6), bản sao từ haitrinh.org/mo-hinh-3d
- `three.r128.min.js` — thư viện three.js (MIT) để xoay mô hình 3D ở slide 17 và 24
- `images/*.m3d` — mô hình 3D nén: hàm cá mập hổ (slide 17), răng Megalodon (slide 24)

## Nguồn mô hình 3D (CC BY-NC 4.0, chỉ dùng phi thương mại)

- Tiger Shark Jaw (NHMW-ZOO-FS-50080) — Natural History Museum Vienna: https://sketchfab.com/3d-models/tiger-shark-jaw-nhmw-zoo-fs-50080-24a3fb75b6e440cebbaae2e2cf872d15
- Megalodon fossil shark tooth — Lapworth Museum of Geology: https://sketchfab.com/3d-models/megalodon-fossil-shark-tooth-b7c2c0e4194945a284897abe025e2600
