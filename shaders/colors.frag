#ifdef GL_ES
precision mediump float;
#endif

#define PI 3.14159265359

uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;
varying vec2 pos;

vec3 colorA = vec3(0.149, 0.141, 0.912);
vec3 colorB = vec3(1.000, 0.833, 0.224);

float plot(vec2 st, float pct) {
    return smoothstep(pct - 0.01, pct, st.y) -
    smoothstep(pct, pct + 0.01, st.y);
}

float dstep(float t, float e1, float e2) {
    return smoothstep(e1 - 0.1, e1 + 0.1, t) - smoothstep(e2 - 0.1, e2 + 0.1, t);
}

vec3 rainbow[7];

void main() {
    // 2. Befüllen der Indizes
    rainbow[0] = vec3(1.0, 0.0, 0.0); // Rot
    rainbow[1] = vec3(1.0, 0.5, 0.0); // Orange
    rainbow[2] = vec3(0.2196, 0.1451, 0.9137); // Gelb
    rainbow[3] = vec3(0.0, 1.0, 0.0); // Grün
    rainbow[4] = vec3(0.0, 0.0, 1.0); // Blau
    rainbow[5] = vec3(0.29, 0.0, 0.51); // Indigo
    rainbow[6] = vec3(0.58, 0.0, 0.83); // Violett    vec2 st = pos;
    
    vec2 st = pos;
    vec3 color = vec3(0.0);
    vec3 pct = vec3(st.x);
    
    // color = mix(colorA, colorB, pct);
    
    // // Plot transition lines for each channel
    // color = mix(color, vec3(1.0, 0.0, 0.0), plot(st, pct.r));
    // color = mix(color, vec3(0.0, 1.0, 0.0), plot(st, pct.g));
    // color = mix(color, vec3(0.0, 0.0, 1.0), plot(st, pct.b));
    
    // color = vec3(pct.x * vec3(0.1725, 0.2039, 0.6157) + pct.y * vec3(0.7569, 0.9216, 0.0275) + pct.z * vec3(0.9686, 0.0314, 0.1098));
    
    for(int i = 0; i < 7; i ++ ) {
        color += rainbow[i] * dstep(st.x, float(i) / 7.0, (float(i) + 1.0) / 7.0);
    }
    
    gl_FragColor = vec4(color, 1.0);
}
