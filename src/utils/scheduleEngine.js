export const COACHES = ["孙刚", "齐文泉", "姜波", "刘嵩", "刘皓龙"];

const STORAGE_KEY = 'schedule_overrides';

export function generateBaseSchedule(weeksCount = 24) {
    let schedule = [];
    let currentIndex = 0;
    let currentThursday = new Date("2026-07-02");

    for (let i = 0; i < weeksCount; i++) {
        let dateString = currentThursday.toISOString().split('T')[0];
        
        let c1 = COACHES[currentIndex % 5];
        let c2 = COACHES[(currentIndex + 1) % 5];
        let c3 = COACHES[(currentIndex + 2) % 5];
        
        let restCoaches = COACHES.filter(name => name !== c1 && name !== c2 && name !== c3);

        schedule.push({
            weekIndex: i + 1,
            date: dateString,
            baseCoaches: [c1, c2, c3],
            displayCoaches: [c1, c2, c3],
            restCoaches: restCoaches,
            isModified: false
        });

        currentIndex = (currentIndex + 2) % 5;
        currentThursday.setDate(currentThursday.getDate() + 7);
    }
    return schedule;
}

export function getOverrides() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : {};
    } catch {
        return {};
    }
}

export function saveOverride(date, coaches) {
    const overrides = getOverrides();
    overrides[date] = coaches;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
}

export function removeOverride(date) {
    const overrides = getOverrides();
    delete overrides[date];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
}

export function getMergedSchedule(weeksCount = 24) {
    const baseSchedule = generateBaseSchedule(weeksCount);
    const overrides = getOverrides();

    return baseSchedule.map(item => {
        if (overrides[item.date]) {
            return {
                ...item,
                displayCoaches: overrides[item.date],
                isModified: true
            };
        }
        return item;
    });
}

export function swapCoach(date, originalCoach, replacementCoach) {
    const schedule = getMergedSchedule();
    const weekItem = schedule.find(item => item.date === date);
    
    if (!weekItem) return false;
    
    const currentCoaches = [...weekItem.displayCoaches];
    const coachIndex = currentCoaches.indexOf(originalCoach);
    
    if (coachIndex === -1) return false;
    if (currentCoaches.includes(replacementCoach)) return false;
    
    currentCoaches[coachIndex] = replacementCoach;
    
    saveOverride(date, currentCoaches);
    return true;
}

export function resetWeek(date) {
    removeOverride(date);
}

export function resetAllOverrides() {
    localStorage.removeItem(STORAGE_KEY);
}
