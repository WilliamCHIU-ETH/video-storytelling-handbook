# HeyGen Field Guide

> `as_of: 2026-08-20`　證據強度：供應商文件＋目前工作流程觀察；尚未做跨模型對照實驗。

## 這是什麼類型的工具

HeyGen 是高封裝的 Avatar SaaS。它將 Avatar 身份、聲音、對嘴、部分人物表演、場景編輯與渲染包在同一產品裡。

目前主要工作流程偏向：

```text
逐字稿
→ 選擇 Avatar／Voice
→ 自動對嘴與基礎動作
→ A-roll MP4
```

這種封裝的價值，是把穩定講者 A-roll 的大量技術責任交給 SaaS；代價是部分行為仍由產品內部決定。

## 不同 Avatar engine 不應混為一談

- **Avatar III**：HeyGen 的 Quick Avatar 文件將它描述為 lip-sync only、最快生成的選項。
- **Avatar IV／V**：可使用更多表情、手勢、視線或 motion reference 控制。

來源：[Quick Avatar Video](https://help.heygen.com/en/articles/12903996-quick-avatar-video)

因此，「HeyGen 很黑箱」較精確的說法是：

> HeyGen 的封裝程度很高，公開控制面依 Avatar engine 與工作模式而異。

## 官方建議，可作為第一版操作假設

1. 先預聽語音，修正發音、標點與停頓，再生成 Avatar。
2. 先逐 Scene 檢查聲音、表情、動作與節奏，再 render 完整影片。
3. Avatar III 適合快速穩定的 lip-sync；需要表演控制時再評估 IV／V。
4. Motion Prompt 一次聚焦一個主要手勢或情緒。
5. 不要把攝影機、場景移動、道具操作或背景變化塞入只控制人物表演的 Motion Prompt。
6. Avatar V 表演僵硬時，先檢查聲音能量、base look 與 motion reference；官方指出聲音和輸入影像可能比 Prompt 更優先。

來源：[Script Tips](https://help.heygen.com/en/articles/9574152-script-tips)、[Motion Prompts](https://help.heygen.com/en/articles/12805098-fine-tune-avatar-gestures-and-movements-with-custom-motion-prompts-avatar-iv-v)、[Avatar & Voice FAQ](https://help.heygen.com/en/articles/15544929-avatar-voice-faq-troubleshooting-best-practices-and-credits)

## 尚未確認

- 不同語言、聲音與 Avatar engine 的表演品質差異。
- Motion Prompt 對短影音留存或敘事理解是否有實際改善。
- HeyGen A-roll 與生成式 B-roll 的最佳責任分配比例。
- 供應商建議是否能跨版本沿用。
