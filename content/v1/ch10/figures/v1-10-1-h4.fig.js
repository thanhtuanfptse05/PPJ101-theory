module.exports = {
  "type": "diagram",
  "width": 860,
  "height": 230,
  "alt": "Sửa đúng loại nguyên nhân",
  "items": [
    {
      "at": [
        430,
        28
      ],
      "text": "Sửa đúng loại nguyên nhân",
      "font": "sans",
      "size": 20,
      "weight": 700
    },
    {
      "box": {
        "x": 40,
        "y": 85,
        "w": 240,
        "h": 85
      },
      "lines": [
        "Không compile?",
        "Kiểm token/cú pháp/kiểu"
      ],
      "size": 17,
      "font": "sans",
      "fill": "blueSoft",
      "stroke": "outer"
    },
    {
      "box": {
        "x": 320,
        "y": 85,
        "w": 240,
        "h": 85
      },
      "lines": [
        "Runtime?",
        "Loại lỗi + frame"
      ],
      "size": 17,
      "font": "sans",
      "fill": "orangeSoft",
      "stroke": "inner"
    },
    {
      "box": {
        "x": 600,
        "y": 85,
        "w": 240,
        "h": 85
      },
      "lines": [
        "Logic?",
        "Đặc tả + bảng vết"
      ],
      "size": 17,
      "font": "sans",
      "fill": "greenSoft",
      "stroke": "result"
    }
  ]
};
