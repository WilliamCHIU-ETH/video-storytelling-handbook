# 依責任選擇工具

工具選擇不是單純比較誰的畫質最好，而是決定哪些創作責任交給誰。

## AI 影音工具的抽象層級

```text
Foundation Model
    ↓
Model API／Platform
    ↓
垂直 SaaS
    ↓
工作流／Agent
    ↓
剪輯、合成與交付
```

同一供應商可能同時提供多層；SaaS 與 API 不是互斥選項。

## 比較工具時應問

1. 使用者需要提供什麼？
2. 工具替使用者承擔什麼？
3. 哪些控制被公開，哪些仍是黑箱？
4. 修改一個句子、動作或鏡頭的重生成本是什麼？
5. 能否保留角色、聲音、參考素材與版本 lineage？
6. 輸出是否能進入後續剪輯、合成與 QA？

## HeyGen 與 Seedance 的責任差異

| 面向 | HeyGen Avatar | Seedance 類生成模型 |
| --- | --- | --- |
| 主要任務 | 穩定講者／Avatar A-roll | 生成場景、動作、鏡頭與視聽素材 |
| 常見輸入 | Script、Voice、Avatar、Motion 設定 | Prompt、Reference、動作、鏡頭、聲音 |
| 工具代辦 | 對嘴、身份、基礎表演、渲染 | 場景、動態、攝影機、部分聲音與編輯 |
| 主要黑箱 | 對嘴與表演如何生成 | 物理、連續性與指令如何落地 |

完整資訊請看 [HeyGen Field Guide](../field-guide/heygen.md) 與 [Seedance Field Guide](../field-guide/seedance.md)。
