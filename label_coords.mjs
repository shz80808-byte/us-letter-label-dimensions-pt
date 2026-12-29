/**
 * 计算 US Letter (612 × 792 pt) 上第 index 个标签（从左上角 0 开始）的原点坐标。
 * 支持对称居中与非对称左边距覆盖（如 5161 的 left_pt = 12 pt）。
 * @param {number} index - 0-based 标签序号
 * @param {{cols:number, slots:number, w_pt:number, h_pt:number, gap_x_pt:number, left_pt?:number|null}} tpl
 * @param {number} [offsetXmm=0] - 水平校准偏移（mm）
 * @param {number} [offsetYmm=0] - 垂直校准偏移（mm）
 * @returns {{x:number, y:number}}
 */
export function getLabelOriginPt(index, tpl, offsetXmm = 0, offsetYmm = 0) {
  const MM_TO_PT = 72 / 25.4;
  const rows = tpl.slots / tpl.cols;
  const startX = tpl.left_pt ?? (612 - tpl.cols * tpl.w_pt - (tpl.cols - 1) * tpl.gap_x_pt) / 2;
  const startY = (792 - tpl.h_pt * rows) / 2;
  return {
    x: startX + (index % tpl.cols) * (tpl.w_pt + tpl.gap_x_pt) + offsetXmm * MM_TO_PT,
    y: startY + Math.floor(index / tpl.cols) * tpl.h_pt + offsetYmm * MM_TO_PT,
  };
}
