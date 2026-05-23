/**
 * TechMart - Image Fix & Fallback Handler
 * Handles broken images with category-specific real product fallbacks
 */

const ImageFix = {

    // ✅ Real product fallback images per category (100% Reliable Unsplash)
    fallbacks: {
        "smartphones":  "/api/proxy-image?url=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1511707171634-5f897ff02aa9%3Fq%3D80%26w%3D800",
        "mobiles":      "/api/proxy-image?url=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1511707171634-5f897ff02aa9%3Fq%3D80%26w%3D800",
        "laptops":      "/api/proxy-image?url=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1496181133206-80ce9b88a853%3Fq%3D80%26w%3D800",
        "tvs":          "/api/proxy-image?url=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1593640408182-31c70c8268f5%3Fq%3D80%26w%3D800",
        "headphones":   "/api/proxy-image?url=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1505740420928-5e560c06d30e%3Fq%3D80%26w%3D800",
        "tablets":      "/api/proxy-image?url=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1544244015-0df4b3ffc6b0%3Fq%3D80%26w%3D800",
        "cameras":      "/api/proxy-image?url=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1516035069371-29a1b244cc32%3Fq%3D80%26w%3D800",
        "gaming":       "/api/proxy-image?url=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1606144042614-b2417e99c4e3%3Fq%3D80%26w%3D800",
        "smart home":   "/api/proxy-image?url=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1558002038-1055907df827%3Fq%3D80%26w%3D800",
        "accessories":  "/api/proxy-image?url=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1505740420928-5e560c06d30e%3Fq%3D80%26w%3D800",
        "default":      "/api/proxy-image?url=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1511707171634-5f897ff02aa9%3Fq%3D80%26w%3D800"
    },

    getFallback(category) {
        const key = (category || 'default').toLowerCase();
        return this.fallbacks[key] || this.fallbacks['default'];
    },

    // Fix a single <img> element
    fixImg(img) {
        if (!img._fixApplied) {
            img._fixApplied = true;
            img.addEventListener('error', () => {
                const cat = img.closest('[data-category]')?.dataset?.category
                         || img.dataset?.category
                         || 'default';
                const fallback = this.getFallback(cat);
                if (img.src !== fallback) {
                    img.src = fallback;
                }
            });
        }
    },

    // Apply to all product images on page
    fixAll() {
        document.querySelectorAll('img[data-product-img], .card-image img, .product-img, .pdp-image img').forEach(img => {
            this.fixImg(img);
        });
    },

    // Observe DOM for dynamically added images
    observe() {
        const observer = new MutationObserver((mutations) => {
            mutations.forEach(m => {
                m.addedNodes.forEach(node => {
                    if (node.nodeType === 1) {
                        const imgs = node.tagName === 'IMG' ? [node] : [...node.querySelectorAll('img')];
                        imgs.forEach(img => this.fixImg(img));
                    }
                });
            });
        });
        observer.observe(document.body, { childList: true, subtree: true });
    },

    init() {
        this.fixAll();
        this.observe();
    }
};

// Auto-init
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => ImageFix.init());
} else {
    ImageFix.init();
}

window.ImageFix = ImageFix;
