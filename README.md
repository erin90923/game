# 政常發揮｜債務危機・央行總裁篇

[開啟遊戲](https://twelve-years-governance.courteousseal65.chatgpt.site/)　·　單人　·　每局八次決策　·　約五分鐘

下載 `index.html` 就能用瀏覽器離線玩。查閱史料需要網路。遊戲不需要登入，結局圖鑑存在自己的瀏覽器。

## 你是央行總裁

政府和債主談還款條件，央行要想辦法讓銀行繼續運作。每次從三個方案中選一項。涉及委員會、跨國協商或聯合監理時，你決定支持哪個提案，遊戲模擬提案獲採用的情境。選完會看到決策後果和當時的真實做法。

| 劇本 | 當時的總裁 | 你要處理的兩難 |
| --- | --- | --- |
| 南韓 2008 | [李成太](https://www.bis.org/review/r090710c.pdf) | 銀行的美元短債到期，該先動用存底，還是爭取[美韓貨幣互換](https://www.federalreserve.gov/newsevents/pressreleases/monetary20081029b.htm)？ |
| 希臘 2015 | [Yannis Stournaras](https://www.bankofgreece.gr/en/news-and-media/press-office/news-list/news?announcement=034f5f14-2480-46fa-8b6a-5d3846c3db64) | 存戶急著提款，如何在[歐洲央行規定的額度和抵押品條件](https://www.ecb.europa.eu/press/pr/date/2015/html/pr150706.en.html)下維持銀行周轉？ |
| 斯里蘭卡 2022–24 | [P. Nandalal Weerasinghe](https://www.cbsl.gov.lk/en/node/12244) | [政府暫停償付部分外債](https://www.elibrary.imf.org/view/journals/002/2023/116/article-A001-en.xml)後，怎麼穩住盧比，又不讓貸款利息壓垮小店？ |
| 尚比亞 2024 | [Denny Kalyalya](https://www.bis.org/speeches/20240305-launch-monetary-policy-report) | [換債碰上乾旱](https://www.imf.org/en/News/Articles/2024/06/26/pr-24242-zambia-imf-completes-3rd-review-under-ecf-and-approves-augmentation)，進口用掉美元，央行要留多少外匯？ |

## 怎麼看指標

- 上面四格越高越好。南韓看美元周轉和外匯存底，希臘看歐元周轉和銀行承擔損失的能力，斯里蘭卡和尚比亞看外匯存底和物價穩定。四國都要顧市場信心和民生。
- 債務壓力越低越好。這個數字反映模擬的還款壓力，不能當作政府欠款金額或債務占 GDP 比率。第 3、7 次決策後，達 65 會有額外壓力，42 以下會出現緩解效果。各國另有一次取決於早期選擇的專屬後續。
- 點「紀錄」可回顧決策、變化與史實。人物對話、指標、後果與八種結局是遊戲推演。南韓的劇本聚焦銀行短期外債，南韓在這次危機中[避免了對外違約](https://www.imf.org/en/news/articles/2015/09/28/04/53/pn09103)。

課堂討論可以從這個問題開始。當銀行手頭缺現金，跟銀行已經賠光了資本，央行再借它一筆錢分別會怎樣？

## 程式碼

劇本、像素圖、介面和規則都在 `index.html`。`countries` 設定各國的開局、指標和延遲效果，`run` 依選擇重算狀態，`pressure` 計算還款壓力，`finale` 判定結局。Sites 用 `node worker/build.mjs` 打包。GitHub Pages 可直接使用根目錄的 `index.html`。
