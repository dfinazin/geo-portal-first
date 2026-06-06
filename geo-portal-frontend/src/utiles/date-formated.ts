export const dateFormated = (dateString: string | null | undefined): string => {
    let dateObj;
    if (dateString) {
        dateObj = new Date(dateString);
    }
    if (!dateObj) {
        return '';
    }
    return dateObj.toLocaleDateString('ru-RU');
};
