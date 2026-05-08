import { create } from 'zustand';
import { DEFAULT_SHADER } from '@/lib/templates';

interface ShaderState {
  code: string;
  name: string;
  isCompiling: boolean;
  error: string | null;
  setCode: (code: string) => void;
  setName: (name: string) => void;
  setError: (error: string | null) => void;
  setCompiling: (isCompiling: boolean) => void;
}

export const useShaderStore = create<ShaderState>((set) => ({
  code: DEFAULT_SHADER,
  name: "New Shader",
  isCompiling: false,
  error: null,
  setCode: (code) => set({ code }),
  setName: (name) => set({ name }),
  setError: (error) => set({ error }),
  setCompiling: (isCompiling) => set({ isCompiling }),
}));
