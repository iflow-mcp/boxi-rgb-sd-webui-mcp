import path from "path";

// Stable Diffusion API URL - 支持模拟模式
export const SD_API_URL = process.env.SD_API_URL || "http://127.0.0.1:7860";
export const MOCK_MODE = process.env.MOCK_MODE === "true" || false;

// Output directory for generated images - 使用跨平台路径
export const OUTPUT_DIR = process.env.OUTPUT_DIR || path.join(process.cwd(), "output");

// Default image generation parameters optimized for SDXL (1024x1024)
export const DEFAULT_PARAMS = {
  width: 1024,
  height: 1024,
  steps: 30,
  cfg_scale: 7,
  sampler_index: "Euler a",
  negative_prompt: "",
  seed: -1
};