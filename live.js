// リアルタイム体験談ページのJavaScript

document.addEventListener('DOMContentLoaded', function() {
    // フィルター機能
    const filterBtns = document.querySelectorAll('.filter-btn');
    const feedItems = document.querySelectorAll('.feed-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // アクティブボタンの切り替え
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const filter = this.dataset.filter;
            
            // フィードアイテムのフィルタリング
            feedItems.forEach(item => {
                if (filter === 'all' || item.dataset.status === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // クイック投稿フォーム
    const quickForm = document.getElementById('quickPostForm');
    if (quickForm) {
        quickForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const textarea = this.querySelector('textarea');
            const urgencySelect = this.querySelector('.urgency-select');
            
            if (textarea.value.trim()) {
                // 新しい投稿を作成
                createNewPost(textarea.value, urgencySelect.value);
                
                // フォームをリセット
                textarea.value = '';
                urgencySelect.value = 'normal';
                
                // 成功メッセージ
                showNotification('投稿が送信されました！', 'success');
            }
        });
    }

    // アクションボタンのイベント
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('action-btn')) {
            handleActionClick(e.target);
        }
    });

    // 自動更新機能
    setInterval(updateFeed, 30000); // 30秒ごとに更新

    // ライブインジケーターのアニメーション
    animateLiveIndicator();

    // 統計の自動更新
    setInterval(updateStats, 60000); // 1分ごとに統計更新
});

// 新しい投稿を作成
function createNewPost(content, urgency) {
    const liveFeed = document.getElementById('liveFeed');
    const timestamp = new Date().toLocaleString('ja-JP');
    const username = `匿名ユーザー#${Math.floor(Math.random() * 9999)}`;
    
    let statusClass = 'normal';
    let statusText = '進行中';
    
    if (urgency === 'urgent') {
        statusClass = 'urgent';
        statusText = '緊急';
    } else if (urgency === 'help') {
        statusClass = 'urgent';
        statusText = '助けて';
    }

    const newPost = document.createElement('div');
    newPost.className = `feed-item ${statusClass}`;
    newPost.dataset.status = 'happening';
    
    newPost.innerHTML = `
        <div class="feed-header">
            <span class="username">${username}</span>
            <span class="timestamp">たった今</span>
            <span class="status-badge ${statusClass}">${statusText}</span>
        </div>
        <div class="feed-content">
            <p>${content}</p>
        </div>
        <div class="feed-actions">
            <button class="action-btn support">👥 応援 (0)</button>
            <button class="action-btn advice">💡 アドバイス (0)</button>
            <button class="action-btn follow">📱 経過を見る</button>
        </div>
    `;

    // 新しい投稿を最上部に追加
    liveFeed.insertBefore(newPost, liveFeed.firstChild);
    
    // アニメーション効果
    newPost.style.opacity = '0';
    newPost.style.transform = 'translateY(-20px)';
    
    setTimeout(() => {
        newPost.style.transition = 'all 0.5s ease';
        newPost.style.opacity = '1';
        newPost.style.transform = 'translateY(0)';
    }, 100);
}

// アクションボタンのクリック処理
function handleActionClick(button) {
    const action = button.classList.contains('support') ? 'support' : 
                  button.classList.contains('advice') ? 'advice' : 'follow';
    
    if (action === 'support') {
        // 応援数を増やす
        const currentText = button.textContent;
        const currentCount = parseInt(currentText.match(/\d+/)[0]);
        button.textContent = currentText.replace(/\d+/, currentCount + 1);
        button.style.background = '#9370db';
        button.style.color = 'white';
        
        showNotification('応援を送りました！', 'success');
    } else if (action === 'advice') {
        // アドバイスモーダルを表示
        showAdviceModal();
    } else if (action === 'follow') {
        // フォロー機能
        button.textContent = '📱 フォロー中';
        button.style.background = '#32cd32';
        button.style.color = 'white';
        
        showNotification('経過をフォローします', 'info');
    }
}

// アドバイスモーダルを表示
function showAdviceModal() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>アドバイスを送る</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <textarea placeholder="心霊体験へのアドバイスを入力してください..." rows="4"></textarea>
                <div class="advice-suggestions">
                    <h4>よく使われるアドバイス:</h4>
                    <button class="suggestion-btn">明かりをつけてください</button>
                    <button class="suggestion-btn">安全な場所に移動してください</button>
                    <button class="suggestion-btn">信頼できる人に連絡してください</button>
                    <button class="suggestion-btn">お守りを身につけてください</button>
                </div>
            </div>
            <div class="modal-actions">
                <button class="btn btn-secondary modal-cancel">キャンセル</button>
                <button class="btn btn-primary modal-send">送信</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // モーダルのイベント処理
    modal.querySelector('.modal-close').onclick = () => modal.remove();
    modal.querySelector('.modal-cancel').onclick = () => modal.remove();
    modal.querySelector('.modal-send').onclick = () => {
        showNotification('アドバイスを送信しました！', 'success');
        modal.remove();
    };
    
    // 提案ボタンのクリック処理
    modal.querySelectorAll('.suggestion-btn').forEach(btn => {
        btn.onclick = () => {
            const textarea = modal.querySelector('textarea');
            textarea.value = btn.textContent;
        };
    });
    
    // 背景クリックで閉じる
    modal.onclick = (e) => {
        if (e.target === modal) modal.remove();
    };
}

// 通知を表示
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: bold;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    if (type === 'success') {
        notification.style.background = '#32cd32';
    } else if (type === 'error') {
        notification.style.background = '#dc143c';
    } else {
        notification.style.background = '#9370db';
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// フィードの自動更新
function updateFeed() {
    // ランダムに新しい投稿を追加（実際の実装ではサーバーから取得）
    if (Math.random() < 0.3) { // 30%の確率で新しい投稿
        const samplePosts = [
            { content: "エレベーターで一人で乗っていたのに、途中の階で誰かが降りる音がしました...", urgency: "normal" },
            { content: "夜中に洗面所の鏡に知らない人が映っています。助けてください！", urgency: "urgent" },
            { content: "職場の階段で足音が聞こえるのですが、誰もいません。", urgency: "normal" },
            { content: "車の後部座席に誰かが座っている気配がします。運転中で怖いです。", urgency: "urgent" }
        ];
        
        const randomPost = samplePosts[Math.floor(Math.random() * samplePosts.length)];
        createNewPost(randomPost.content, randomPost.urgency);
    }
}

// ライブインジケーターのアニメーション
function animateLiveIndicator() {
    const indicator = document.querySelector('.live-indicator');
    if (indicator) {
        setInterval(() => {
            indicator.style.opacity = indicator.style.opacity === '0.3' ? '1' : '0.3';
        }, 1000);
    }
}

// 統計の更新
function updateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const currentValue = parseInt(stat.textContent);
        const change = Math.floor(Math.random() * 5) - 2; // -2から+2の変化
        const newValue = Math.max(0, currentValue + change);
        
        if (newValue !== currentValue) {
            stat.style.transform = 'scale(1.1)';
            setTimeout(() => {
                stat.textContent = newValue;
                stat.style.transform = 'scale(1)';
            }, 200);
        }
    });
}

// もっと読み込む機能
function loadMoreFeed() {
    const liveFeed = document.getElementById('liveFeed');
    const loadMoreBtn = document.querySelector('.load-more button');
    
    loadMoreBtn.textContent = '読み込み中...';
    loadMoreBtn.disabled = true;
    
    // 模擬的な読み込み遅延
    setTimeout(() => {
        // 追加のフィードアイテムを作成
        for (let i = 0; i < 3; i++) {
            const samplePosts = [
                { content: "古い家に引っ越してから、毎晩同じ時間に天井から音がします。", status: "resolved" },
                { content: "写真に写らないはずの人影が写っていました。", status: "happening" },
                { content: "深夜のコンビニで、レジの後ろに誰かが立っている気配がします。", status: "happening" }
            ];
            
            const post = samplePosts[Math.floor(Math.random() * samplePosts.length)];
            const feedItem = createOldPost(post.content, post.status);
            liveFeed.appendChild(feedItem);
        }
        
        loadMoreBtn.textContent = 'もっと読み込む';
        loadMoreBtn.disabled = false;
    }, 1500);
}

// 過去の投稿を作成
function createOldPost(content, status) {
    const feedItem = document.createElement('div');
    feedItem.className = `feed-item normal`;
    feedItem.dataset.status = status;
    
    const timeAgo = Math.floor(Math.random() * 120) + 30; // 30-150分前
    const username = `匿名ユーザー#${Math.floor(Math.random() * 9999)}`;
    const supportCount = Math.floor(Math.random() * 20) + 1;
    const adviceCount = Math.floor(Math.random() * 10);
    
    let statusBadge = status === 'resolved' ? 
        '<span class="status-badge resolved">解決済み</span>' :
        '<span class="status-badge happening">進行中</span>';
    
    feedItem.innerHTML = `
        <div class="feed-header">
            <span class="username">${username}</span>
            <span class="timestamp">${timeAgo}分前</span>
            ${statusBadge}
        </div>
        <div class="feed-content">
            <p>${content}</p>
        </div>
        <div class="feed-actions">
            <button class="action-btn support">👥 応援 (${supportCount})</button>
            <button class="action-btn advice">💡 アドバイス (${adviceCount})</button>
            <button class="action-btn follow">📱 経過を見る</button>
        </div>
        ${status === 'resolved' ? `
        <div class="resolution">
            <span class="resolution-label">解決:</span>
            <span class="resolution-text">適切な対処により問題が解決しました。</span>
        </div>
        ` : ''}
    `;
    
    return feedItem;
}
