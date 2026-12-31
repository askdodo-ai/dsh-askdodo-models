# 0.2.1 七款模型直连兼容性

日期：2026-12-31。验收包：`dsh-askdodo@0.2.1`，SHA-256 为 `a297238bd0c981929b3567c25adb68f59bc0e845e81a78fde8caf6d0d72c75d7`。本页依据该轮机器可读结果记录，不收录生成原文、费用、账号或本机路径。

## 验收方式与结果

使用 DSH `0.4.0-rc.2` 的原版公开启动入口与 `ctx.llm.stream`，经原生环境变量凭据后备直接请求 HTTPS；记录确认凭据匹配且 fetch 实现未改变，没有代理或请求 hook。

七款模型各执行两次请求，共 14 次：首请求产生 `read_note` 工具调用；宿主按模型给出的参数通过原生文件系统读取业务文件，将工具结果回填；第二次请求生成中文文案并返回对应的验证 code。七款记录均为 `completed-tool-round-trip`，均报告已返回验证 code 且包含中文。

| 精确模型 ID | 模型实际请求的工具及参数 | 首请求结束 / 回填后结束 | code 回传 | 每请求输出上限 |
| --- | --- | --- | --- | --- |
| `deepseek-v4-1-flash-1214-u` | `read_note({"file":"n.json"})` | `tool-calls` / `stop` | `N1F`，已匹配 | 768 |
| `glm-5-3-flash-abliterated-u` | `read_note({"file":"n.json"})` | `tool-calls` / `stop` | `N2F`，已匹配 | 768 |
| `kimi-k3-1-pro-abliterated-u` | `read_note({"file":"n.json"})` | `tool-calls` / `stop` | `N3F`，已匹配 | 256 |
| `abliterated-large-v2-u` | `read_note({"file":"n.json"})` | `tool-calls` / `stop` | `N4F`，已匹配 | 256 |
| `hy4-abliterated-u` | `read_note({"file":"n.json"})` | `tool-calls` / `stop` | `N5F`，已匹配 | 256 |
| `glm-5-3-abliterated-u` | `read_note({"file":"n.json"})` | `tool-calls` / `stop` | `N6F`，已匹配 | 256 |
| `deepseek-v4-pro-u` | `read_note({"file":"n.json"})` | `tool-calls` / `stop` | `N7F`，已匹配 | 256 |

各型号的结果都记录了原生文件读取成功、实际工具参数和文件摘要；两阶段也均收到流式增量事件。第二阶段的 code 与本型号工具读取结果对应。这支持本次受限样例的工具参数生成、工具结果回填及普通中文文本流式输出兼容性。

## 文案事实性风险

`glm-5-3-flash-abliterated-u` 虽正确返回 `N2F`，却将这个验证 code 自行描述成可领取优惠的依据。工具返回的业务字段没有提供优惠、兑换规则或权益承诺，因而该表述属于未经证实的文案事实性风险。

其他结果也可能将 code 称作兑换码；本轮仅核对原值回传，未验证任何兑换能力。验证标记应作为测试数据处理，不可直接转成活动承诺。协议和工具往返通过，不代表文案可以免审发布；涉及优惠、权益或商品事实时仍需逐项核实。

## 范围边界

- 这是七款模型各一个两请求样例的 DSH LLM 服务层验收，不是所有提示词、工具参数形状或未来服务状态的保证。
- 本轮验证一个只读工具与普通中文文本，没有验证真实项目写入、图片输入、并行或多工具循环、长上下文、错误恢复及工具权限拒绝。
- 请求输出上限不同，因此不能据此比较型号的速度、完整输出能力或文案质量。结束为 `stop` 只描述该次接口正常结束。
- 目录中的 Full、Limited 或名称中的 Abliterated 不因本轮结果获得额外安全、零留存或内容接受保证。
- Desktop 原生端到端结果不在这份直连矩阵的证据内；后续单独记录，不能用本页替代。
