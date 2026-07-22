#ifdef GL_ES
precision mediump float;
#endif

#define PI 3.14159265359

uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;
varying vec2 pos;

float plot(vec2 st, float pct) {
    return smoothstep(pct - 0.02, pct, st.y) - smoothstep(pct, pct + 0.02, st.y);
}

void main() {
    vec2 st = pos;
    float x = st.x;
    
    float y;
    y = 0.75 * x+0.25; // default: show linear function
    
    // y = pow(x, 2.0);
    // y = pow(0.1, x); // exponential
    // y = smoothstep(0.2, .8, x);
    // y = mod(x*3., 1.); // return x modulo of 0.5
    // y = fract(x*3.); // fraction is rest like // operator in other languages
    // y = ceil(x);  // nearest integer that is greater than or equal to x
    // y = floor(x * 10.0) / 10.0; // nearest integer less than or equal to x
    // y = sign(x * 2.0 - 1.0); // 0 if negativ, 1 if positiv
    // y = abs(x*2.-1.);   // return the absolute value of x
    // y = clamp(x,0.3,.8); // constrain x to lie between 0.0 and 1.0
    // y = min(.5,x);   // return the lesser of x and 0.0
    // y = max(.5, x); // return the greater of x and 0.0
    // y = sin(x * PI);
    
    // Multiplying
    // y = abs(sin(x * PI * 10.0)) * x;
    
    // Composing
    y = abs(min(0.8, sin(x * PI * 7.0))) * 0.9;
    
    vec3 color = vec3(y);
    float pct = plot(st, y);
    color = (1.0 - pct) * color + pct * vec3(0.0, 1.0, 0.0); // aka mix function aka lerp - mix makes for all channels a lerp
    
    gl_FragColor = vec4(color, 1.0);
}
