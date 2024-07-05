const { useEnv, useState } = owl;

export function useStore() {
    const env = useEnv();
    return useState(env.store);
}

export async function getLang() {
    try {
        const response = await fetch("/get/lang");
        const data = await response.json();
        if (!data.lang) {
            throw new Error("Error while fetching session language");
        }
        return data.lang;
    }
    catch (error) {
        console.error('An error occurred:', error);
    }
}

export async function setLang(lang) {
    try {
        const response = await fetch("/set/lang/" + lang);
        const data = await response.json();
        if (!data.lang) {
            throw new Error("Error while fetching session language");
        }
        return data.lang;
    }
    catch (error) {
        console.error('An error occurred:', error);
    }
    
}
