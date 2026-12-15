module.exports = {
  "type": "diagram",
  "width": 860,
  "height": 490,
  "alt": "Stack ở đáy fact(4)",
  "items": [
    {
      "at": [
        430,
        25
      ],
      "text": "Stack khái niệm: đỉnh ở trên",
      "font": "sans",
      "size": 20,
      "weight": 700
    },
    {
      "box": {
        "x": 250,
        "y": 60,
        "w": 360,
        "h": 55
      },
      "lines": [
        "fact(0): n=0",
        "return 1 (đang thực hiện)"
      ],
      "font": "sans",
      "size": 16,
      "fill": "greenSoft",
      "stroke": "result"
    },
    {
      "box": {
        "x": 250,
        "y": 125,
        "w": 360,
        "h": 55
      },
      "lines": [
        "fact(1): n=1",
        "chờ fact(0) để nhân 1"
      ],
      "font": "sans",
      "size": 16,
      "fill": "purpleSoft",
      "stroke": "secant"
    },
    {
      "box": {
        "x": 250,
        "y": 190,
        "w": 360,
        "h": 55
      },
      "lines": [
        "fact(2): n=2",
        "chờ fact(1) để nhân 2"
      ],
      "font": "sans",
      "size": 16,
      "fill": "purpleSoft",
      "stroke": "secant"
    },
    {
      "box": {
        "x": 250,
        "y": 255,
        "w": 360,
        "h": 55
      },
      "lines": [
        "fact(3): n=3",
        "chờ fact(2) để nhân 3"
      ],
      "font": "sans",
      "size": 16,
      "fill": "purpleSoft",
      "stroke": "secant"
    },
    {
      "box": {
        "x": 250,
        "y": 320,
        "w": 360,
        "h": 55
      },
      "lines": [
        "fact(4): n=4",
        "chờ fact(3) để nhân 4"
      ],
      "font": "sans",
      "size": 16,
      "fill": "purpleSoft",
      "stroke": "secant"
    },
    {
      "box": {
        "x": 250,
        "y": 385,
        "w": 360,
        "h": 55
      },
      "lines": [
        "main: chờ fact(4)",
        "Lời gọi ngoài cùng"
      ],
      "font": "sans",
      "size": 16,
      "fill": "blueSoft",
      "stroke": "outer"
    },
    {
      "at": [
        120,
        86
      ],
      "text": "ĐỈNH",
      "font": "sans",
      "size": 18,
      "color": "result"
    },
    {
      "at": [
        120,
        414
      ],
      "text": "ĐÁY",
      "font": "sans",
      "size": 18,
      "color": "outer"
    }
  ]
};
