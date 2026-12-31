import "server-only";

const MAX_BYTES = 100 * 1024;

// Các mẫu bị chặn: script, sự kiện inline, object/iframe, liên kết javascript
const FORBIDDEN = [
  /<script/i,
  /<foreignobject/i,
  /<iframe/i,
  /<embed/i,
  /<object/i,
  /<!entity/i,
  /\son[a-z]+\s*=/i,
  /javascript:/i,
];

export async function readSafeSvg(file: File): Promise<string> {
  if (file.size === 0 || file.size > MAX_BYTES) {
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

  if (FORBIDDEN.some((pattern) => pattern.test(text))) {
    throw new Error("SVG chứa nội dung không được phép");
  }

  return text;
}
