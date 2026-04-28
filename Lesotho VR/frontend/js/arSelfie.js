const arSelfie = {
    init() {
        document.getElementById('arSelfieBtn').onclick = () => this.capture();
    },
    capture() {
        const canvas = document.querySelector('canvas');
        if (!canvas) return alert('No canvas found');
        const dataURL = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.download = `lesotho_selfie_${Date.now()}.png`;
        link.href = dataURL;
        link.click();
        analytics.logEvent('ar_selfie', {});
        this.showToast('Selfie saved!');
    },
    showToast(msg) {
        const toast = document.createElement('div'); toast.className = 'toast'; toast.innerText = msg;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 2000);
    }
};