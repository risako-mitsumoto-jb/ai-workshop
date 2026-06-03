# 🧭 AI駆動開発体験：当日用 
**（テンプレートリポジトリからCodespaces起動）**

この資料は、インターン当日にスムーズに AI 開発体験を行うための  
**当日用ガイド（テンプレートリポジトリからCodespaces起動）** をまとめたものです。

PC とインターネットがあれば完了します。

---

# 0. 推奨環境

- **Google Chrome**  
- **Microsoft Edge**  
- **Safari（最新版）**

※スマホ・タブレットでは参加できません  
※PCメモリは 8GB 以上推奨

---

# 1. GitHub にログインする（約1分）

https://github.com/


---

# 2. 当日使用するテンプレートから独立したリポジトリを作る（1分）

当日はこちらのテンプレートを使用します。

👉 https://github.com/aBaba-cis/ai-schedule-workshop

## やること

1. テンプレートリポジトリを開く
2. 右上の緑のボタン`Use this template` → `Create a new repository`をクリックする
3. 新しいリポジトリを作成する
   - Include all branches は「Off」
   - 新しいリポジトリ名を入力　例：「ai-schedule-workshop」
   - Choose visibility は「Private」
　
   ![Create a new repository](images/github1.png)

4. Create repository をクリック
5. 作成された自分のリポジトリを開く

---

# 3. Codespaces を起動する（2分）

## ① 自分のリポジトリを開く
（2で作成したリポジトリ）

## ② 「Code」→「Codespaces」→「Create codespace」  
クリックすると、ブラウザ上で VS Code が起動します。

## ③ 起動後の画面  
- 左：ファイル一覧  
- 中央：エディタ  
- 下：ターミナル（今回は使いません）
- 右：チャット

![Codespaces](images/image-1.png)

---

# 4. Live Serverを追加（約1分）

## ① 拡張機能タブを開く  
画面左側のメニューから **拡張機能（Extensions）** をクリックします。

## ② 「Live Server」を検索する  
検索欄に **Live Server** と入力します。

## ③ 「Install」をクリックする  
**Live Server** を選び、**Install** をクリックしてください。

![Live Server](images/image-2.png)

※インストール完了まで少し待つ場合があります

---

これで準備完了です。

---

# 5. 当日の流れ（簡易版）

1. Codespaces を起動・環境準備  
2. AI（GitHub Copilot）を使って  
   - 今週の予定を要約  
   - リスク・注意点を抽出  
   - 優先度を判定  
3. 動作確認  
4. 改善依頼（プロンプト改善）  
5. まとめ

---
