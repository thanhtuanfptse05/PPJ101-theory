module.exports = {
  "type": "diagram",
  "width": 860,
  "height": 340,
  "alt": "Khoanh vùng lỗi khởi động",
  "items": [
    {
      "at": [
        430,
        28
      ],
      "text": "Khoanh vùng lỗi khởi động",
      "font": "sans",
      "size": 20,
      "weight": 700,
      "color": "ink"
    },
    {
      "box": {
        "x": 40,
        "y": 65,
        "w": 240,
        "h": 78
      },
      "lines": [
        "Không thấy javac",
        "Kiểm PATH và JDK"
      ],
      "size": 17,
      "font": "sans",
      "fill": "blueSoft",
      "stroke": "outer"
    },
    {
      "box": {
        "x": 320,
        "y": 65,
        "w": 240,
        "h": 78
      },
      "lines": [
        "Không thấy lớp",
        "Kiểm thư mục và -cp"
      ],
      "size": 17,
      "font": "sans",
      "fill": "orangeSoft",
      "stroke": "inner"
    },
    {
      "box": {
        "x": 600,
        "y": 65,
        "w": 240,
        "h": 78
      },
      "lines": [
        "Sai class version",
        "Kiểm phiên bản runtime"
      ],
      "size": 17,
      "font": "sans",
      "fill": "greenSoft",
      "stroke": "result"
    }
  ]
};
