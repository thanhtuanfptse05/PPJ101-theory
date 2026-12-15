module.exports = {
  "type": "diagram",
  "width": 860,
  "height": 330,
  "alt": "Hai pipeline thực thi Java và CPython song song; không chuyển bytecode giữa hai runtime.",
  "items": [
    {
      "at": [
        430,
        25
      ],
      "text": "Hai pipeline thực thi, hai runtime",
      "size": 21,
      "font": "sans",
      "weight": 700
    },
    {
      "box": {
        "x": 30,
        "y": 70,
        "w": 240,
        "h": 80
      },
      "lines": [
        "Java source",
        ".java"
      ],
      "size": 17,
      "font": "sans",
      "fill": "blueSoft",
      "stroke": "outer"
    },
    {
      "arrow": {
        "from": [
          274,
          110
        ],
        "to": [
          306,
          110
        ]
      },
      "color": "muted"
    },
    {
      "box": {
        "x": 310,
        "y": 70,
        "w": 240,
        "h": 80
      },
      "lines": [
        "javac → bytecode",
        ".class"
      ],
      "size": 17,
      "font": "sans",
      "fill": "orangeSoft",
      "stroke": "inner"
    },
    {
      "arrow": {
        "from": [
          554,
          110
        ],
        "to": [
          586,
          110
        ]
      },
      "color": "muted"
    },
    {
      "box": {
        "x": 590,
        "y": 70,
        "w": 240,
        "h": 80
      },
      "lines": [
        "JVM",
        "Thông dịch / JIT"
      ],
      "size": 17,
      "font": "sans",
      "fill": "greenSoft",
      "stroke": "result"
    },
    {
      "box": {
        "x": 30,
        "y": 205,
        "w": 240,
        "h": 80
      },
      "lines": [
        "Python source",
        ".py"
      ],
      "size": 17,
      "font": "sans",
      "fill": "blueSoft",
      "stroke": "outer"
    },
    {
      "arrow": {
        "from": [
          274,
          245
        ],
        "to": [
          306,
          245
        ]
      },
      "color": "muted"
    },
    {
      "box": {
        "x": 310,
        "y": 205,
        "w": 240,
        "h": 80
      },
      "lines": [
        "CPython compiler",
        "Bytecode nội bộ"
      ],
      "size": 17,
      "font": "sans",
      "fill": "orangeSoft",
      "stroke": "inner"
    },
    {
      "arrow": {
        "from": [
          554,
          245
        ],
        "to": [
          586,
          245
        ]
      },
      "color": "muted"
    },
    {
      "box": {
        "x": 590,
        "y": 205,
        "w": 240,
        "h": 80
      },
      "lines": [
        "CPython runtime",
        "Thực thi bytecode"
      ],
      "size": 17,
      "font": "sans",
      "fill": "greenSoft",
      "stroke": "result"
    }
  ]
};
