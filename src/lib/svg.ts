import "server-only";
import {
  SVG_MAX_BYTES,
  SVG_FORBIDDEN_PATTERNS,
} from "@/constants/svg";

export async function readSafeSvg(file: File): Promise<string> {
  if (file.size === 0 || file.size > SVG_MAX_BYTES) {
    throw new Error("File SVG phải nhỏ hơn 100 KB");
  }

  const isSvgName = file.name.toLowerCase().endsWith(".svg");
  if (file.type !== "image/svg+xml" && !isSvgName) {
    throw new Error("Chỉ nhận file SVG");
  }

  const text = await file.text();

  if (!/<svg[\s>]/i.test(text)) {
    throw new Error("File không phải SVG hợp lệ");
  }

  if (SVG_FORBIDDEN_PATTERNS.some((pattern) => pattern.test(text))) {
    throw new Error("SVG chứa nội dung không được phép");
  }

  return text;
}
