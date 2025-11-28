function setup() {
  createCanvas(600, 400);
  colorMode(RGB);
}

// 물 원
function drawcircle(baseX, baseY, baseD, seed, basecolor) {
  let t = millis() / 1000.0;
  let a = frameCount * 0.02;

  // 흔들림
  let moveX = 5 * sin(a + seed * 0.3) + map(noise(seed * 10, t * 0.3), 0, 1, -4, 4);
  let moveY = 3 * cos(a + seed * 0.5) + map(noise(seed * 20, t * 0.3), 0, 1, -3, 3);

  // 크기 
  let change = 1 + 0.07 * sin(a * 1.2 + seed);

  // 색 변화
  let base = color(basecolor[0], basecolor[1], basecolor[2], basecolor[3]);
  let lighter = color(
    constrain(basecolor[0] + 20, 0, 255),
    constrain(basecolor[1] + 20, 0, 255),
    constrain(basecolor[2] + 20, 0, 255),
    basecolor[3]
  );

  let mix = 0.5 + 0.5 * sin(t * 0.7 + seed);
  mix += (noise(seed * 30, t * 0.5) - 0.5) * 0.3;
  mix = constrain(mix, 0, 1);

  let c = lerpColor(base, lighter, mix);

  // 6초: 색변화
  if (t > 6) {
    let fade = constrain((t - 6) / 4.0, 0, 1);
    let gray = color(235, 235, 235, basecolor[3]);
    c = lerpColor(c, gray, fade);
  }

  noStroke();
  fill(c);
  circle(baseX + moveX, baseY + moveY, baseD * change);
}

// 물 타원
function drawellipse(baseX, baseY, baseW, baseH, seed, basecolor) {
  let t = millis() / 1000.0;
  let a = frameCount * 0.02;

  let moveX = 5 * sin(a + seed * 0.4) + map(noise(seed * 11, t * 0.3), 0, 1, -4, 4);
  let moveY = 3 * cos(a + seed * 0.6) + map(noise(seed * 21, t * 0.3), 0, 1, -3, 3);

  let change = 1 + 0.07 * sin(a * 1.3 + seed * 0.7);

  let base = color(basecolor[0], basecolor[1], basecolor[2], basecolor[3]);
  let lighter = color(
    constrain(basecolor[0] + 20, 0, 255),
    constrain(basecolor[1] + 20, 0, 255),
    constrain(basecolor[2] + 20, 0, 255),
    basecolor[3]
  );

  let mix = 0.5 + 0.5 * sin(t * 0.6 + seed);
  mix += (noise(seed * 31, t * 0.5) - 0.5) * 0.3;
  mix = constrain(mix, 0, 1);

  let c = lerpColor(base, lighter, mix);

  if (t > 6) {
    let fade = constrain((t - 6) / 4.0, 0, 1);
    let gray = color(235, 235, 235, basecolor[3]);
    c = lerpColor(c, gray, fade);
  }

  noStroke();
  fill(c);
  ellipse(baseX + moveX, baseY + moveY, baseW * change, baseH * change);
}

// 나무 색
function treeFill(basecolor, seed) {
  let t = millis() / 1000.0;
  let base = color(basecolor[0], basecolor[1], basecolor[2], basecolor[3]);
  let c = base;

  // 6초: 색 변화
  if (t > 6) {
    let fade = constrain((t - 6) / 4.0, 0, 1);
    let black = color(0, 0, 0, basecolor[3]);
    c = lerpColor(base, black, fade);
  }

  fill(c);
}

function draw() {
  background(245);

  let t = millis() / 1000.0;
  let a = frameCount * 0.02;

  // 물
  drawcircle(105, 93, 247, 1,   [80, 120, 60, 230]);   // 초
  drawcircle(30, 386, 180, 2,   [100, 80, 50, 230]);   // 갈
  drawcircle(300, 13, 279, 3,   [110, 90, 60, 230]);   // 갈
  drawcircle(360, 400, 225, 4,  [70, 100, 50, 230]);   // 초
  drawcircle(420, 53, 195, 5,   [100, 130, 80, 230]);  // 초
  drawcircle(90, 200, 210, 6,   [90, 100, 60, 230]);   // 초
  drawcircle(210, 253, 225, 7,  [120, 90, 70, 230]);   // 갈
  drawellipse(270, 133, 210, 133, 8, [80, 130, 70, 240]); // 초
  drawcircle(330, 320, 180, 9,  [100, 100, 60, 230]);  // 초
  drawellipse(450, 240, 150, 200, 10, [90, 80, 50, 230]); // 갈
  drawcircle(540, 346, 195, 11, [95, 110, 65, 240]);   // 초
  drawcircle(525, 106, 180, 12, [105, 85, 55, 230]);   // 갈
  drawcircle(60, 53, 195, 13,   [85, 125, 75, 240]);   // 초
  drawcircle(585, 220, 165, 14, [115, 100, 70, 230]);  // 갈
  drawcircle(150, 333, 180, 15, [75, 95, 55, 230]);    // 초
  drawcircle(300, 387, 210, 16, [100, 140, 90, 240]);  // 초
  drawcircle(0, 267, 210, 17,   [90, 70, 50, 230]);    // 갈
  drawcircle(600, 40, 225, 18,  [120, 140, 80, 255]);  // 초
  drawellipse(480, 120, 150, 175, 19, [110, 90, 70, 240]); // 갈
  drawellipse(375, 200, 210, 175, 20, [100, 120, 60, 240]); // 초

  // 나무 흔들림
  function treemove(seed) {
    return 3 * sin(a * 0.8 + seed) + map(noise(200 + seed, t * 0.5), 0, 1, -2, 2);
  }

  // 1번 나무
  let off1 = treemove(1);
  treeFill([0, 120, 200, 230], 1);
  triangle(97 + off1, 400, 120 + off1, 106, 142 + off1, 400);

  treeFill([0, 120, 200, 220], 1);
  rect(60 + off1, 253, 126, 18);
  treeFill([30, 150, 220, 200], 1);
  rect(67 + off1, 274, 96, 16);
  treeFill([90, 180, 240, 180], 1);
  rect(82 + off1, 293, 72, 13);

  // 2번 나무
  let off2 = treemove(2);
  treeFill([80, 170, 240, 220], 2);
  triangle(187 + off2, 400, 210 + off2, 80, 232 + off2, 400);

  treeFill([0, 100, 190, 230], 2);
  triangle(187 + off2, 80, 210 + off2, 13, 232 + off2, 80);

  // 3번 나무
  let off3 = treemove(3);
  treeFill([20, 150, 210, 210], 3);
  triangle(277 + off3, 400, 300 + off3, 53, 322 + off3, 400);

  // 4번 나무
  let off4 = treemove(4);
  treeFill([0, 100, 190, 230], 4);
  triangle(367 + off4, 400, 390 + off4, 93, 412 + off4, 400);

  treeFill([40, 150, 225, 190], 4);
  rect(345 + off4, 149, 102, 10);
  treeFill([0, 120, 200, 200], 4);
  rect(360 + off4, 165, 84, 10);
  treeFill([90, 180, 240, 170], 4);
  rect(375 + off4, 181, 66, 10);

  // 5번 나무
  let off5 = treemove(5);
  treeFill([60, 160, 230, 220], 5);
  triangle(457 + off5, 400, 480 + off5, 66, 502 + off5, 400);

  treeFill([0, 120, 200, 230], 5);
  triangle(465 + off5, 66, 480 + off5, 13, 495 + off5, 66);

  // 생각
  let thoughtPoints = [
    { x: 75, y: 53, seed: 1 },
    { x: 180, y: 40, seed: 2 },
    { x: 300, y: 66, seed: 3 },
    { x: 450, y: 33, seed: 4 },
    { x: 555, y: 80, seed: 5 }
  ];

  for (let i = 0; i < thoughtPoints.length; i++) {
    let p = thoughtPoints[i];
    let pulse = 3 + 2 * sin(t * 3 + p.seed) + (noise(500 + p.seed, t * 1.3) - 0.5) * 3;
    let bright = map(noise(600 + p.seed, t * 0.7), 0, 1, 150, 255);

    stroke(100, 150, 255, bright);
    strokeWeight(pulse);
    point(p.x, p.y);
  }

  // 선 색변화
  let lineMix = 0.5 + 0.5 * sin(t * 0.8);
  lineMix += (noise(900, t * 0.4) - 0.5) * 0.3;
  lineMix = constrain(lineMix, 0, 1);

  let lineC1 = color(120, 180, 255, 100);
  let lineC2 = color(220, 240, 255, 180);
  let linecolor = lerpColor(lineC1, lineC2, lineMix);

  stroke(linecolor);
  strokeWeight(1);
  line(75, 53, 180, 40);
  line(180, 40, 300, 66);
  line(300, 66, 450, 33);
  line(450, 33, 555, 80);
}

function keyPressed() {
  if (key === 's') {
    saveGif('myAnimation.gif', 12); 
  }
}

