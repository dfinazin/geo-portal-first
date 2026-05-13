export const request = async (url: string, method?: string, data?: object) => {
    try {
        const req = await fetch(url, {
            headers: {
                'Content-Type': 'application/json',
            },
            method: method || 'GET',
            body: data ? JSON.stringify(data) : undefined,
        });
        if (!req.ok) {
            return { error: req.statusText };
        } else {
            return await req.json();
        }
    } catch (error) {
        if (error instanceof Error) {
            return { error: error.message };
        }
    }
};
