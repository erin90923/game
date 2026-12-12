# 政常發揮｜債務危機・四國篇

[開始遊戲](https://twelve-years-governance.courteousseal65.chatgpt.site/)　·　單人　·　每局八次決策　·　約五分鐘

下載 `index.html` 後直接用瀏覽器開啟即可離線遊玩。查閱史料連結需要網路。遊戲不要求登入，只有已解鎖的結局圖鑑保存在自己的瀏覽器。

## 四個國家，四場危機

| 玩家接手的時期 | 開局的難題 | 背景資料 |
| --- | --- | --- |
| 南韓 2008 | 銀行還美元的期限到了，國外卻不願續借。你要用政府信用擔保嗎？ | [國際清算銀行](https://www.bis.org/publications/policy-responses-dislocations-fx-swap-market-experience-korea.pdf#page=6)、[IMF](https://www.imf.org/en/news/articles/2015/09/28/04/53/pn09103) |
| 希臘 2010–2012 | 赤字比預期大。要接受紓困，你願意把哪一筆支出刪掉？ | [歐洲穩定機制](https://www.esm.europa.eu/assistance/greece) |
| 斯里蘭卡 2022–2024 | 美元快用完，燃料、藥物和到期外債怎麼排？ | [世界銀行](https://www.worldbank.org/en/news/statement/2022/07/28/world-bank-statement-on-sri-lanka)、[IMF](https://www.elibrary.imf.org/view/journals/002/2023/116/article-A001-en.xml) |
| 尚比亞 2020–2024 | 違約後要跟各國政府和基金分別談判，還要應付旱災。 | [IMF 債務分析](https://www.elibrary.imf.org/view/journals/002/2023/256/article-A003-en.xml)、[債券交換與乾旱](https://www.imf.org/en/News/Articles/2024/06/26/pr-24242-zambia-imf-completes-3rd-review-under-ecf-and-approves-augmentation) |

## 遊戲怎麼帶進報告

1. 開場可以問「明天要還一筆錢，今天卻只夠買藥或還債，你會先付哪一筆？」
2. 每個人各自在自己的裝置選一國。八次決策都從三個方案選一個。上一題的結果和史實分開顯示，點「紀錄」可以隨時翻回去看。
3. 結束後找同學比較。哪一次為了守住信用，犧牲了工作或公共服務？哪一次把還款留給了以後？如果能事先做一件事，想避免哪種風險？

南韓的案例聚焦銀行短期外債和美元周轉，並未發生主權違約。另三國聚焦政府債務。角色以危機開始時的領導人為起點，跨政府的政策由玩家接續處理。人物對話、指標和八種結局是教學模擬。史料依時間順序顯示，沒有把玩家的決定當作史實。

## 程式碼

所有場景、像素圖、樣式和遊戲規則都在 `index.html`。`countries` 設定各國起點和延遲後果，`run` 依決策重算指標，`finale` 依最後的周轉、信用、民生和財政餘裕決定結局。選項效果是教學假設，並非經濟預測。

網站使用 `node worker/build.mjs` 將網頁打包供 Sites 發布。部署至 GitHub Pages 也可直接使用根目錄的 `index.html`。
