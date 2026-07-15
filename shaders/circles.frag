precision mediump float;

varying vec2 pos;
uniform float u_time;
uniform sampler2D u_texture;
uniform vec2 u_mouse;
uniform vec2 u_resolution;

const int num_circles = 50;
uniform vec3 circles[num_circles];

void main() {
  vec2 p = pos;
  // p = fract(p * 5.);
  
  float state = 1.0;
  for(int i = 0; i < num_circles; i ++ ) {
    float d = length(p - circles[i].xy) - circles[i].z;
    d = smoothstep(0.0, 0.005, d);
    state *= d;
  }
  
  // mouse
  float d = length(p - (u_mouse / u_resolution)) - 0.03;
  d = smoothstep(0.0, 0.005, d);
  state *= d;
  
  vec3 col = vec3(state);
  gl_FragColor = vec4(col, 1.0);
}
