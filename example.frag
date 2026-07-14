precision mediump float;


varying vec2 pos;
uniform float millis;
uniform sampler2D texture;
uniform vec3 colors[2];

const int num_circles = 50;
uniform vec3 circles[num_circles];

void main() {
  vec2 p = pos;
  // p = fract(p * 5.);

  float state = 1.;
  for (int i = 0; i < num_circles; i++) {
    float d = length(p - circles[i].xy) - circles[i].z;
    d = step(0., d);
    state *= d;
  }
  
  vec3 col = vec3(state);
  gl_FragColor = vec4(col, 1.);
}
