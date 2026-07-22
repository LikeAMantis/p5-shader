#ifdef GL_ES
precision mediump float;
#endif

#define PI 3.14159265359

uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;
varying vec2 pos;

void main() {
    vec3 color = vec3(0.0);
    vec2 st = pos;
    
    float r = 0.1;
    float c1 = distance(vec2(0.4, 0.4), st) - r;
    float c2 = distance(vec2(0.6, 0.6), st) - r;
    float pct = c1 * c2;
    pct = step(0., pct);
    //pct = (sin(pct * 2.0 * PI * u_time) + 1.0) / 2.0 * 0.8;
    
    // pct = distance(st, c1) + distance(st, c2);
    // pct = min(distance(st, c1), distance(st, c2));
    // pct = max(distance(st, c1), distance(st, c2));
    // pct = pow(distance(st, c1), distance(st, c2));
    
    color = vec3(pct);
    
    gl_FragColor = vec4(color, 1.0);
}