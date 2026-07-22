#ifdef GL_ES
precision mediump float;
#endif

#define PI 3.14159265359

uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;
varying vec2 pos;

float rect(vec2 st, vec2 size, vec2 origin) {
    vec2 res = 1.0 - step(size / 2.0, abs(st - origin));
    return res.x * res.y;
}

mat2 rotate2d(in float angle) {
    return mat2(cos(angle), - sin(angle), sin(angle), cos(angle));
}

void main() {
    vec3 color = vec3(0.0);
    vec2 st = pos;
    // st = pos - 0.5; // center space
    
    float pct = rect(st, vec2(0.8, 0.8), vec2(0.5, 0.5));
    pct *= 1.0 - rect(st, vec2(0.7, 0.7), vec2(0.5, 0.5));
    pct = max(pct, rect(st, vec2(0.05, 1), vec2(0.2, 0.5)));
    pct = max(pct, rect(st, vec2(0.05, 0.8), vec2(0.6, 0.5)));
    pct = max(pct, rect(st, vec2(0.15, 0.05), vec2(0.6, 0.4)));
    // rotation
    pct = max(pct, rect(rotate2d(PI / 4.0) * (st - vec2(0.5, 0.5)), vec2(1.0, 0.05), vec2(0.0, 0.0)));
    
    float w = 0.4;
    // moving origint to left of rectangle
    pct = max(pct, rect(st - vec2(w / 2.0, 0.0), vec2(w, 0.05), vec2(0.5, 0.3)));
    
    color = vec3(pct);
    color = max(color, rect(st, vec2(0.7, 0.7), vec2(0.5, 0.5)) * vec3(0.1765, 0.1451, 0.7373));
    color = max(color, (1.0 - rect(st, vec2(0.7, 0.7), vec2(0.5, 0.5))) * vec3(1.0, 0, 0));
    
    gl_FragColor = vec4(color, 1.0);
}
