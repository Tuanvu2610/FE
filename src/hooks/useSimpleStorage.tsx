import { useState, useEffect } from 'react';

function useSimpleStorage(key: string, defaultValue: any, type = 'local') {
    const storage = type === 'local' ? window.localStorage : window.sessionStorage;

    const [value, setValue] = useState(() => {
        const saved = storage.getItem(key);
        return saved ? JSON.parse(saved) : defaultValue;
    });

    useEffect(() => {
        storage.setItem(key, JSON.stringify(value));
    }, [key, value, storage]);

    return [value, setValue];
}
export default useSimpleStorage