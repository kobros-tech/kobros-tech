const { useEnv, useState } = owl;

export function useStore() {
    const env = useEnv();
    return useState(env.store);
}

export async function getLang() {
    const response = await fetch("/get/lang");
    const data = await response.json();
    if (!data.lang) {
        throw new Error("Error while fetching session language");
    }
    return data.lang;
}

export async function setLang(lang) {
    const response = await fetch("/set/lang/" + lang);
    const data = await response.json();
    if (!data.lang) {
        throw new Error("Error while fetching session language");
    }
    
    return data.lang;
}
