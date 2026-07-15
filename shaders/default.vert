attribute vec3 aPosition;
attribute vec2 aTexCoord;
varying vec2 pos;

uniform mat4 uModelViewMatrix;
uniform mat4 uProjectionMatrix;

void main() {
  pos = aTexCoord;
  // pos.y = 1.0 - aTexCoord.y;
  
  vec4 position = vec4(aPosition, 1);
  position.xy = position.xy * 2.0 - 1.0;
  
  // position = uProjectionMatrix * uModelViewMatrix * position;
  gl_Position = position;
}

