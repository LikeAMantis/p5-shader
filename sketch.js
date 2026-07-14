// load in the shader
function preload() {
  exampleShader = loadShader('example.vert', 'example.frag');
  textureImg = loadImage("dog.jpg")
}

function setup() {
  createCanvas(600, 600, WEBGL); 
  
  // tell p5 to use the shader
  shader(exampleShader);
  exampleShader.setUniform("texture", textureImg); 
  exampleShader.setUniform("colors", [.7,.7,.7,0,0,0]);
  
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
  exampleShader.setUniform("millis", millis()); 

  // run shader
  rect(0, 0, width, height);
  // ellipse(0, 0, width, height, 150);
}

