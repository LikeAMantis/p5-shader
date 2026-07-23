#ifdef GL_ES
precision mediump float;
#endif

#define PI 3.14159265359

uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;
varying vec2 pos;

vec2 circles[3];

void main() {
    circles[0] = vec2(0.4, 0.4);
    circles[1] = vec2(0.6, 0.6);
    circles[2] = vec2(0.7, 0.4);
    
    vec3 color = vec3(0.0);
    vec2 st = pos;
    float r = 0.05;
    float pct = 1.0;
    
    for(int i = 0; i < 3; i ++ ) {
        float circle = distance(circles[i], st) - r;
        
        // Different Combinations
        // pct *= circle;
        // pct = min(pct, circle);
        pct = pow(distance(circles[0], st) - r, distance(circles[1], st) - r); // only works with 2 cicles?
    }
    
    // pct = step(0.0, pct);
    // pct = (sin(pct * PI * u_time) + 1.0) / 2.0 * 0.8;
    
    color = vec3(pct);
    gl_FragColor = vec4(color, 1.0);
}