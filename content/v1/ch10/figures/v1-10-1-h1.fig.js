module.exports = {
  "type": "diagram",
  "width": 860,
  "height": 230,
  "alt": "Lỗi được phát hiện lúc nào",
  "items": [
    {
      "at": [
        430,
        28
      ],
      "text": "Lỗi được phát hiện lúc nào",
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
        "Trước chạy",
        "Lexical / syntax / static"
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
        "Khi chạy",
        "Ngoại lệ theo dữ liệu"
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
        "So với đặc tả",
        "Logic có thể vẫn chạy"
      ],
      "size": 17,
      "font": "sans",
      "fill": "greenSoft",
      "stroke": "result"
    }
  ]
};
