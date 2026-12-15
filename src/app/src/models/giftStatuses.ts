export function GetGiftStatusName(status: number) {
    switch (status) {
        case 0:
            return "Санта ещё не знает, что дарит тебе подарок";
        case 1:
            return "Санта узнал о твоём подарке";
        case 2:
            return "Санта ищет подарок для тебя";
        case 3:
            return "Санта ждёт, пока приедет твой подарок и собрает его";
        case 4:
            return "Подарок готов к вручению";
        case 5:
            return "Вам подарили ваш подарок";
        default:
            return "???";
    }
}

export function GetGiftStatusMinimalName(status: number) {
    switch (status) {
        case 0:
            return "Не узнал о подарке";
        case 1:
            return "Узнал о подарке";
        case 2:
            return "Поиск подарка";
        case 3:
            return "Ожидание и сборка подарка";
        case 4:
            return "Подарок готов";
        case 5:
            return "Подарок выдан";
        default:
            return "???";
    }
}