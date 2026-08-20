import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "披萨尺寸换算";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "pizza_size",
    description: "披萨尺寸换算：按参数精确计算，返回详细结果（经验参考）。",
    parameters: {"from_inch":{"type":"number","required":true,"description":"原尺寸（英寸）"},"to_inch":{"type":"number","required":true,"description":"目标尺寸（英寸）"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const r2 = (x) => Math.round(x * 100) / 100;
  const from = Number(a.from_inch), to = Number(a.to_inch);
  const areaRatio = (to * to) / (from * from);
  return { output: { from_inch: from, to_inch: to, dough_multiplier: r2(areaRatio), note: "披萨是圆形，面饼按面积等比缩放：面团量×直径比²。8寸→12寸需×2.25倍面团。" } };
})(args),
  }));
}

export { apply, inject, name };
