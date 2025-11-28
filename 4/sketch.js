// 상태
let monkey = false;   // false = 사람, true = 원숭이
let eatBanana = 0;    // 0:배고픔, 1:하나, 2:반, 3:기쁨

// 버튼
let btnX = 540, btnY = 60, btnR = 40;




function setup() {
  createCanvas(600, 400);
}



function draw() {
  drawScene();
  fill(255, 255, 255, 150)
  ellipse(mouseX, mouseY, 20, 20);
}



function drawScene() {
  // 배경
  if (monkey) {
    background(120, 180, 120);   // 원숭이 모드
  } else {
    background(182, 205, 223);   // 사람 모드
  }

  // 총괄
  if (monkey) {
    drawMonkey();
    drawBanana();
  } else {
    drawHuman();
  }

  // 모드 전환 버튼
  drawButton();
}




// 사람 모드
function drawHuman() {

  rectMode(CENTER);

  // 윤곽선 공통
  stroke(0);
  strokeWeight(5);

  // 귀
  fill(247, 216, 190);
  circle(200, 160, 40);
  circle(400, 160, 40);

  // 목
  fill(247, 216, 190);
  rect(300, 250, 100, 100, 16);

  // 얼굴
  fill(247, 216, 190);
  ellipse(300, 145, 200, 220);

  // 몸통
  fill(247, 216, 190);
  ellipse(300, 380, 360, 180);

  // 가디건
  fill(40, 40, 40);
  quad(125, 300, 230, 295, 310, 420, 118, 420);
  quad(475, 300, 370, 295, 290, 420, 482, 420);

  // 팔 구분선
  line(180, 360, 180, 400); 
  line(420, 360, 420, 400);

  // 이너
  fill(255);
  triangle(260, 342, 340, 342, 300, 410);

  // 목부분 윤곽선 지우기
  noStroke();
  fill(247, 216, 190);
  rect(300, 250, 94, 120, 16);

  // 머리카락
  stroke(60, 40, 20);
  strokeWeight(5);
  noFill();
  const LEFT_SHIFT  = -30;
  const RIGHT_SHIFT =  30;

  for (let i = 0; i < 8; i++) {
    let t = i / 7;
    let rootX = (270 + LEFT_SHIFT) - i * 5;
    let rootY = 90;
    let c1x = rootX - 30;
    let c1y = 175 + 25 * t;
    let endY = 285 + 110 * t;
    let endX = rootX - (15 + 6 * t);
    let c2x  = endX + (25 - 10 * t);
    let c2y  = endY - 36;
    bezier(rootX, rootY, c1x, c1y, c2x, c2y, endX, endY);
  }

  for (let i = 0; i < 8; i++) {
    let t = i / 7;
    let rootX = (330 + RIGHT_SHIFT) + i * 5;
    let rootY = 90;
    let c1x = rootX + 30;
    let c1y = 175 + 25 * t;
    let endY = 285 + 110 * t;
    let endX = rootX + (15 + 6 * t);
    let c2x  = endX - (25 - 10 * t);
    let c2y  = endY - 36;
    bezier(rootX, rootY, c1x, c1y, c2x, c2y, endX, endY);
  }

  // 머리 뚜껑
  fill(60, 40, 20);
  noStroke();
  arc(300, 135, 215, 220, PI, 0, CHORD);
  noFill();
  stroke(0);
  strokeWeight(5);
  arc(300, 135, 210, 220, PI, 0, OPEN);

  // 이마
  noStroke();
  fill(247, 216, 190);
  triangle(235, 135, 365, 135, 300, 85);

  // 앞머리
  stroke(60, 40, 20);
  strokeWeight(4);
  noFill();
  bezier(285, 95, 270, 115, 260, 135, 270, 150);
  bezier(275, 95, 255, 115, 245, 135, 255, 150);
  bezier(315, 95, 330, 115, 340, 135, 330, 150);
  bezier(325, 95, 345, 115, 355, 135, 345, 150);

  // 가르마, 
  noFill();
  stroke(255, 255, 255, 140);
  strokeWeight(3);
  arc(242, 135, 70, 60, PI + 0.15, PI + 0.85, OPEN);
  arc(358, 135, 70, 60, TWO_PI - 0.85, TWO_PI - 0.15, OPEN);
  stroke(255, 255, 255, 170);
  strokeWeight(3);
  line(300, 34, 300, 80);
  stroke(50, 35, 20, 120);
  strokeWeight(2);
  line(302, 40, 302, 80);

  // 눈
  noStroke();
  fill(50, 35, 25);
  ellipse(265, 160, 18, 26);
  ellipse(335, 160, 18, 26);
  fill(255);
  ellipse(260, 155, 5, 7);
  ellipse(267, 165, 3, 4);
  ellipse(330, 155, 5, 7);
  ellipse(337, 165, 3, 4);

  // 속눈썹
  stroke(50, 35, 25);
  strokeWeight(3);
  line(258, 150, 254, 144);
  line(263, 150, 260, 143);
  line(337, 150, 340, 143);
  line(342, 150, 346, 144);

  // 눈썹
  stroke(50, 35, 25);
  strokeWeight(4);
  line(245, 130, 275, 130);
  line(325, 130, 355, 130);

  // 코
  noFill();
  stroke(50, 35, 20);
  strokeWeight(3);
  ellipse(300, 187, 18, 15);

  // 입
  stroke(80, 50, 50);
  strokeWeight(3);
  line(285, 215, 315, 215);
}




// 원숭이 모드
function drawMonkey() {

  rectMode(CENTER);
  
  stroke(0);
  strokeWeight(5);

  // 귀
  fill(120, 80, 50);
  circle(190, 160, 60);
  circle(410, 160, 60);
  fill(240, 210, 185);
  circle(190, 160, 38);
  circle(410, 160, 38);

  // 목
  fill(120, 80, 50);
  rect(300, 250, 100, 100, 16);

  // 머리
  fill(120, 80, 50);
  ellipse(300, 145, 210, 220);
  fill(240, 210, 185);
  ellipse(300, 165, 170, 160);

  // 몸
  fill(90, 60, 35);
  ellipse(300, 380, 360, 200);
  fill(240, 210, 185);
  ellipse(300, 400, 190, 160);

  // 팔 구분선
  stroke(0);
  line(180, 360, 180, 400);
  line(420, 360, 420, 400);

  // 눈
  noStroke();
  fill(50, 35, 25);
  ellipse(265, 160, 18, 26);
  ellipse(335, 160, 18, 26);
  fill(255);
  ellipse(260, 155, 5, 7);
  ellipse(267, 165, 3, 4);
  ellipse(330, 155, 5, 7);
  ellipse(337, 165, 3, 4);

  // 속눈썹
  stroke(50, 35, 25);
  strokeWeight(3);
  line(258, 150, 254, 144);
  line(263, 150, 260, 143);
  line(337, 150, 340, 143);
  line(342, 150, 346, 144);

  // 눈썹
  stroke(50, 35, 25);
  strokeWeight(4);
  line(245, 130, 275, 130);
  line(325, 130, 355, 130);

  // 코
  noFill();
  stroke(50, 35, 20);
  strokeWeight(3);
  ellipse(300, 187, 18, 15);

  // 입
  noStroke();
  fill(80, 50, 50);
  if (eatBanana === 3) {  // 다 먹으면 웃음
    arc(300, 210, 50, 30, 0, PI, CHORD);
  } else {
    rect(300, 215, 40, 15, 5); // 기본 무표정
  }
}




// 바나나

function drawBanana() {
  
  // 0: 배고픔, 꼬르륵 효과
  if (eatBanana === 0) {
    noFill();
    stroke(120, 80, 50, 180);
    strokeWeight(4);
    let wob = sin(frameCount * 0.3) * 8;
    arc(300, 345, 90 + wob, 38, 0.15, PI - 0.15);
    arc(300, 355, 120 + wob, 46, 0.15, PI - 0.15);
    return;
  }

  // 3: 배부름, 폭죽 효과
  if (eatBanana === 3) {
    noStroke();
    for (let i = 0; i < 20; i++) {  
  fill(random(240, 255), random(200, 240), random(60, 100));
  noStroke();
  let pulse = abs(sin(frameCount * 0.0005 + i)) * 4 + 6;  
  circle(
    random(0, 600),   
    random(0, 400),
    pulse
  );
}
    return;
  }

  // 1: 바나나 하나
  noStroke();
  if (eatBanana === 1) {
    fill(255, 225, 80);
    ellipse(300, 260, 30, 100); // 몸통
    fill(200, 160, 80);
    ellipse(300, 310, 10, 20);  // 꼭지
  
  // 2: 바나나 반
  } else if (eatBanana === 2) {
    fill(255, 225, 80);
    ellipse(300, 240, 30, 50);  // 몸통(짧게)
    fill(200, 160, 80);
    ellipse(300, 265, 10, 20);  // 꼭지(아래쪽)
  }
}




// 모드 전환 버튼
function drawButton() {
  noStroke();

  // 버튼 색
  if (monkey) {
    fill(250, 220, 190); // 사람 색
  } else {
    fill(120, 80, 50);   // 원숭이 색
  }
  circle(btnX, btnY, btnR * 2);

  // 키보드 인터랙션 문구 (원숭이 모드일 때만)
  if (monkey) {
    fill(120, 80, 50);           // 반투명 검정
    textSize(30);
    textAlign(LEFT, CENTER);
    text("Press B \nto feed 🍌", 30, 250);
  }
}





// 마우스 인터랙션: 버튼 클릭 시 모드 전환
function mousePressed() {
  if (dist(mouseX, mouseY, btnX, btnY) <= btnR) {
    monkey = !monkey;
    eatBanana = 0;      // 모드 바뀌면 바나나 리셋
  }
}



// 키보드 인터랙션: 바나나 먹이, 저장
function keyPressed() {
  if (monkey && (key === 'b' || key === 'B' || key === 'ㅠ')) {
    eatBanana = (eatBanana + 1) % 4; // 0→1→2→3→0
  }
  
  if (key === 's') {
    saveGif('main', 10);
  }
}


