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
    float d = distance(vec2(0.5, 0.5), st) - r;
    color = vec3(d);
    
    gl_FragColor = vec4(color, 1.0);
}