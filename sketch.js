// load in the shader
function preload() {
  exampleShader = loadShader('./shaders/default.vert', './shaders/rectangle.frag');
  textureImg = loadImage("dog.jpg")
}

function setup() {
  createCanvas(500, 500, WEBGL);
  shader(exampleShader);

  exampleShader.setUniform("u_texture", textureImg);
  exampleShader.setUniform("u_resolution", [width, height]);

  const circles = [];
  for (let i = 0; i < 50; i++) {
    circles.push(random(0, 1));
    circles.push(random(0, 1));
    circles.push(random(0, .1));
  }
  exampleShader.setUniform("circles", circles);

  noStroke();
}

function draw() {
  clear();
  exampleShader.setUniform("u_time", millis() / 1000);
  exampleShader.setUniform("u_mouse", [mouseX, mouseY]);

  // run shader
  rect(-width, -height, width*2, height*2);
  // ellipse(0, 0, width, height, 150);
}

