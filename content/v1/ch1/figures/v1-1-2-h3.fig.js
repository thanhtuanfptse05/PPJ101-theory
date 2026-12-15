module.exports = {
  "type": "diagram",
  "width": 860,
  "height": 340,
  "alt": "PATH khác classpath",
  "items": [
    {
      "at": [
        430,
        28
      ],
      "text": "PATH khác classpath",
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
        "PATH",
        "Tìm java.exe"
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
        "javac Demo.java",
        "Tạo Demo.class"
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
        "java -cp . Demo",
        "Tìm lớp từ thư mục hiện tại"
      ],
      "size": 17,
      "font": "sans",
      "fill": "greenSoft",
      "stroke": "result"
    }
  ]
};
