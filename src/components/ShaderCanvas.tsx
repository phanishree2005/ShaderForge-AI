"use client";

import React, { useEffect, useRef, useState, useMemo } from 'react';
import * as THREE from 'three';
import { DEFAULT_SHADER } from '@/lib/templates';

interface ShaderCanvasProps {
  code: string;
  className?: string;
  onError?: (error: string) => void;
}

export const ShaderCanvas: React.FC<ShaderCanvasProps> = ({ code, className, onError }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.OrthographicCamera | null>(null);
  const meshRef = useRef<THREE.Mesh | null>(null);
  const requestRef = useRef<number>(0);
  const startTimeRef = useRef<number>(performance.now());

  const [fps, setFps] = useState(0);
  const frameCount = useRef(0);
  const lastFpsUpdate = useRef(performance.now());

  const uniforms = useMemo(() => ({
    iTime: { value: 0 },
    iResolution: { value: new THREE.Vector3(1, 1, 1) },
    iMouse: { value: new THREE.Vector4() },
  }), []);

  // Initialization Effect
  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      preserveDrawingBuffer: true 
    });
    
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    rendererRef.current = renderer;
    sceneRef.current = scene;
    cameraRef.current = camera;
    
    containerRef.current.appendChild(renderer.domElement);

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: code || DEFAULT_SHADER,
    });

    const mesh = new THREE.Mesh(geometry, material);
    meshRef.current = mesh;
    scene.add(mesh);

    const handleResize = () => {
      if (!containerRef.current || !rendererRef.current) return;
      const { clientWidth, clientHeight } = containerRef.current;
      rendererRef.current.setSize(clientWidth, clientHeight);
      uniforms.iResolution.value.set(clientWidth, clientHeight, 1);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) {
        uniforms.iMouse.value.x = e.clientX - rect.left;
        uniforms.iMouse.value.y = rect.height - (e.clientY - rect.top);
      }
    };

    window.addEventListener('resize', handleResize);
    containerRef.current.addEventListener('mousemove', handleMouseMove);
    handleResize();

    const animate = (time: number) => {
      frameCount.current++;
      if (time - lastFpsUpdate.current > 1000) {
        setFps(Math.round((frameCount.current * 1000) / (time - lastFpsUpdate.current)));
        frameCount.current = 0;
        lastFpsUpdate.current = time;
      }

      uniforms.iTime.value = (time - startTimeRef.current) / 1000;
      
      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', handleResize);
      containerRef.current?.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(requestRef.current);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      if (containerRef.current && renderer.domElement.parentNode) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Hot-Swap Material Effect
  useEffect(() => {
    if (meshRef.current && code && rendererRef.current && sceneRef.current && cameraRef.current) {
      try {
        // Create a new material for the new code
        const newMaterial = new THREE.ShaderMaterial({
          uniforms,
          vertexShader: `
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = vec4(position, 1.0);
            }
          `,
          fragmentShader: code,
        });

        // Dispose of old material to free GPU memory
        const oldMaterial = meshRef.current.material as THREE.ShaderMaterial;
        oldMaterial.dispose();

        // Swap to new material
        meshRef.current.material = newMaterial;
        
        // Force an immediate render to ensure the new material is compiled
        rendererRef.current.render(sceneRef.current, cameraRef.current);
        
        if (onError) onError("");
      } catch (err: any) {
        if (onError) onError(err.message);
      }
    }
  }, [code, uniforms, onError]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <div className="absolute bottom-4 left-4 glass px-2 py-1 rounded text-[10px] font-mono text-accent/70 pointer-events-none">
        {fps} FPS
      </div>
    </div>
  );
};
