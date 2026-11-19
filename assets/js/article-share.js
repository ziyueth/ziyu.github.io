(() => {
    const controls = document.querySelector('[data-article-share]');
    const canonical = document.querySelector('link[rel="canonical"]');
    const title = document.querySelector('meta[property="og:title"]');
    if (!controls || !canonical || !title) return;

    const shareData = { title: title.content, url: canonical.href };
    const shareButton = controls.querySelector('[data-share]');
    const copyButton = controls.querySelector('[data-copy]');
    const linkField = controls.querySelector('[data-manual-link]');
    const linkInput = linkField.querySelector('input');
    const status = controls.querySelector('[role="status"]');
    const inWeChat = /MicroMessenger/i.test(navigator.userAgent);

    controls.hidden = false;
    controls.querySelector('[data-wechat-tip]').hidden = !inWeChat;

    if (!inWeChat && navigator.share && (!navigator.canShare || navigator.canShare(shareData))) {
        shareButton.hidden = false;
        shareButton.addEventListener('click', async () => {
            status.textContent = '';
            try {
                await navigator.share(shareData);
            } catch (error) {
                if (error.name !== 'AbortError') status.textContent = '无法打开分享菜单，可以复制链接。';
            }
        });
    }

    copyButton.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(shareData.url);
            linkField.hidden = true;
            status.textContent = '链接已复制。';
        } catch {
            linkField.hidden = false;
            linkInput.value = shareData.url;
            linkInput.focus();
            linkInput.select();
            status.textContent = '请手动复制选中的链接。';
        }
    });
})();
