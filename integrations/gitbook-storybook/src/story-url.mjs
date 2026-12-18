const origin = 'https://goodwidgets.gooddollar.org';

export function toStoryCanvas(input) {
    if (typeof input !== 'string') return undefined;
    let link;
    try {
        link = new URL(input.trim());
    } catch {
        return undefined;
    }
    if (link.origin !== origin || link.username || link.password) return undefined;

    const storyId = link.pathname === '/iframe.html'
        ? link.searchParams.get('id')
        : link.pathname === '/'
            ? link.searchParams.get('path')?.match(/^\/story\/([a-z0-9_-]+)$/)?.[1]
            : undefined;
    if (!storyId || !/^[a-z0-9_-]+$/.test(storyId)) return undefined;

    const canvas = new URL('/iframe.html', origin);
    canvas.searchParams.set('id', storyId);
    canvas.searchParams.set('viewMode', 'story');
    return canvas.href;
}
