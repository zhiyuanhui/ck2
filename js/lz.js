// 等待页面加载完成
particlesJS("particles-js", {
  "particles": {
    "number": {
      "value": 80, // 粒子数量
      "density": {
        "enable": true,
        "value_area": 800 // 粒子密度区域
      }
    },
    "color": {
      "value": "#ffffff" // 粒子颜色（支持十六进制、rgb、rgba）
    },
    "shape": {
      "type": "circle" // 粒子形状（circle, edge, triangle, polygon 等）
    },
    "opacity": {
      "value": 0.5, // 不透明度
      "random": true
    },
    "size": {
      "value": 3, // 粒子大小
      "random": true
    },
    "line_linked": {
      "enable": true, // 是否连接粒子
      "distance": 150, // 连接距离阈值
      "color": "#ffffff", // 连接线颜色
      "opacity": 0.4, // 连接线不透明度
      "width": 1 // 连接线宽度
    },
    "move": {
      "enable": true, // 是否运动
      "speed": 1, // 运动速度
      "direction": "none", // 运动方向（none, top, right, bottom, left 等）
      "random": true,
      "straight": false,
      "out_mode": "out", // 超出容器的行为（out, bounce）
      "bounce": false
    }
  },
  "interactivity": {
    "detect_on": "canvas",
    "events": {
      "onhover": {
        "enable": true, // 鼠标悬停交互
        "mode": "grab" // 交互模式（grab, bubble, repulse 等）
      },
      "onclick": {
        "enable": true, // 点击交互
        "mode": "push" // 点击时添加粒子
      },
      "resize": true
    }
  },
  "retina_detect": true // 视网膜屏幕适配
});