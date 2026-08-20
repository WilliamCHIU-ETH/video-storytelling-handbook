# Seedance Field Guide

> `as_of: 2026-08-20`　證據強度：ByteDance／Dreamina 官方能力說明；尚未在本專案實測，不把行銷展示視為已驗證品質。

## 當前版本邊界

ByteDance 於 2026-07-31 公布 Seedance 2.5，將它定位為可使用多模態參考、支援較長生成與延伸／編輯的影音生成模型。

來源：[Seedance 2.5 官方發布](https://seed.bytedance.com/en/blog/one-take-creation-flexible-referencing-introducing-seedance-2-5)

Seedance 同時可作為模型能力與 Dreamina SaaS 工作流的一部分。因此不能只用「裸 API」理解它。

來源：[Dreamina Seedance 2.5](https://dreamina.capcut.com/seedance/seedance-2-5)

## 適合承擔的責任

- 生成不存在的場景、動作與攝影機關係。
- 以圖片、影片或聲音作為視覺與動態參考。
- 產生可進入後續剪輯的 Shot 或 B-roll 候選。
- 在同一生成任務中探索不同構圖、表演或風格方向。

## 第一版規格原則

這些是待驗證的工作假設，不是已證明 Best Practice：

1. 先定義 Beat，再要求模型生成 Shot。
2. 每個短 Shot 保留一個主要動作與注意力焦點。
3. 明確指定每個 Reference 負責身份、構圖、動作、攝影機、聲音或風格中的哪一項。
4. 把主體、可見動作、環境、鏡頭、光線、聲音與結束狀態分開描述。
5. 不用「cinematic」取代可觀察的攝影與美術決策。
6. 將生成結果視為候選素材；是否完成 Beat 仍需在剪輯與完整上下文中驗收。

## 與 HeyGen 的差異

HeyGen 更像把「穩定講者 A-roll」包成服務；Seedance 更像把「場景、動作、鏡頭與多模態參考」交給生成模型。用 Seedance 重建穩定 Avatar 對嘴，使用者通常需要承擔更多身份、動作、聲音、連續性與挑片責任。

## 尚未確認

- 官方公布能力在目前可用產品入口、地區與帳號中的實際差異。
- 繁體中文與英文規格的指令遵循差異。
- 多 Shot／長時間輸出的可用率與一致性。
- 哪些 Reference 組合最能改善短影音的實際敘事理解。
- 生成、延伸與局部修改的實際成本及重跑策略。
