export const SVG_MAX_BYTES = 100 * 1024;

// Các mẫu bị chặn: script, sự kiện inline, object/iframe, liên kết javascript
export const SVG_FORBIDDEN_PATTERNS = [
  /<script/i,
  /<foreignobject/i,
  /<iframe/i,
  /<embed/i,
  /<object/i,
  /<!entity/i,
  /\son[a-z]+\s*=/i,
  /javascript:/i,
];
