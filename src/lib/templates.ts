export const DEFAULT_SHADER = `
precision highp float;

varying vec2 vUv;
uniform float iTime;
uniform vec3 iResolution;
uniform vec4 iMouse;

void main() {
    vec2 uv = vUv;
    
    // Animate colors based on time
    vec3 col = 0.5 + 0.5 * cos(iTime + uv.xyx + vec3(0, 2, 4));
    
    // Add some glow based on mouse position
    float dist = length(uv - iMouse.xy/iResolution.xy);
    col += 0.1 / (dist + 0.1) * vec3(0.0, 0.95, 1.0);

    gl_FragColor = vec4(col, 1.0);
}
`.trim();

export const GALAXY_SHADER = `
precision highp float;
varying vec2 vUv;
uniform float iTime;
uniform vec3 iResolution;

void main() {
    vec2 uv = (vUv - 0.5) * 2.0;
    uv.x *= iResolution.x / iResolution.y;
    
    float t = iTime * 0.2;
    float r = length(uv);
    float angle = atan(uv.y, uv.x) + r * 2.0 - t;
    
    float spiral = sin(angle * 5.0) * 0.5 + 0.5;
    float core = exp(-r * 3.0);
    
    vec3 col = vec3(0.1, 0.4, 1.0) * spiral * exp(-r * 1.5);
    col += vec3(1.0, 0.8, 0.5) * core;
    col += vec3(0.5, 0.2, 0.8) * (1.0 - r) * 0.3;
    
    gl_FragColor = vec4(col, 1.0);
}
`.trim();
