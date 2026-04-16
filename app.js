// Navigation Logic
const navItems = document.querySelectorAll('.nav-item');
const views = document.querySelectorAll('.view-section');

function navigateTo(viewId) {
    // Update nav active state
    navItems.forEach(item => {
        if (item.getAttribute('data-target') === viewId) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Update view active state
    views.forEach(view => {
        if (view.id === viewId) {
            view.classList.add('active');
        } else {
            view.classList.remove('active');
        }
    });
}

// Side menu click handler
navItems.forEach(item => {
    item.addEventListener('click', () => {
        const target = item.getAttribute('data-target');
        // Prevent manual navigation to loading
        if (target !== 'view-loading') {
            navigateTo(target);
        }
    });
});

// Upload box interaction mock
const uploadBox = document.getElementById('uploadBox');
uploadBox.addEventListener('click', () => {
    uploadBox.innerHTML = `
        <img src="./assets/product.png" style="max-height: 150px; border-radius: 12px; margin-bottom: 1rem;">
        <h3>商品圖片已上傳</h3>
    `;
    uploadBox.style.borderColor = 'var(--accent-1)';
    uploadBox.style.background = 'var(--accent-light)';
});

// AI Generation Flow
const btnGenerate = document.getElementById('btn-generate');
const loadingText = document.getElementById('loading-text');

btnGenerate.addEventListener('click', () => {
    // First, show loading screen
    navigateTo('view-loading');

    // Simulate AI pipeline with text updates
    setTimeout(() => {
        loadingText.innerText = "✨ AI 正在撰寫高轉化率文案...";
    }, 1500);

    setTimeout(() => {
        loadingText.innerText = "🎨 AI 正在合成視覺行銷圖片...";
    }, 3000);

    setTimeout(() => {
        loadingText.innerText = "💳 系統正在串接台灣主流支付 QR Code...";
    }, 4500);

    // Finally, go to results
    setTimeout(() => {
        navigateTo('view-creative');
        // update copytext with dynamic name if available
        const productName = document.getElementById('productName').value;
        if(productName) {
            const copyElement = document.getElementById('ai-copytext');
            copyElement.innerHTML = copyElement.innerHTML.replace('【極致煥顏精華液】', `【${productName}】`);
        }
    }, 6000);
});

// Copy Text specific logic
window.copyText = function() {
    const textToCopy = document.getElementById('ai-copytext').innerText;
    navigator.clipboard.writeText(textToCopy).then(() => {
        alert('✅ 文案已成功複製到剪貼簿！');
    }).catch(err => {
        console.error('Could not copy text: ', err);
    });
}

// Go to Ads
const btnNextAds = document.getElementById('btn-next-ads');
btnNextAds.addEventListener('click', () => {
    navigateTo('view-ads');
});
