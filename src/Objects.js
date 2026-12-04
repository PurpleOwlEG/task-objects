export function personUpdate(data) {
    if (data.gender === 'female') {
        delete data.age;
    } else if (data.gender === 'male' && !Object.hasOwn(data, 'income')) {
        data.income = 100000;
    }

    return data;
}

export function objectFieldsList(obj1, obj2, obj3) {
    const keys = [obj1, obj2, obj3].flatMap((obj) => Object.keys(obj));
    return [...new Set(keys)].sort();
}

export function objectClone(obj, count) {
    return Array.from({ length: count }, (_, id) => ({
        ...structuredClone(obj),
        id,
    }));
}
