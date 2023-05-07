import preferences from '../json/preferences.json';

export function sortFunc(array, order, orderBy) {
    function descendingComparator(a, b, orderBy) {
        if (b[orderBy] < a[orderBy]) {
            return -1;
        }
        if (b[orderBy] > a[orderBy]) {
            return 1;
        }
        return 0;
    }

    function getComparator(compOrder, compOrderBy) {
        return compOrder === 'desc'
            ? (a, b) => descendingComparator(a, b, compOrderBy)
            : (a, b) => -descendingComparator(a, b, compOrderBy);
    }

    function stableSort(sortArray, comparator) {
        const stabilizedThis = sortArray.map((el, index) => [el, index]);
        stabilizedThis.sort((a, b) => {
            const sortOrder = comparator(a[0], b[0]);
            if (sortOrder !== 0) return sortOrder;
            return a[1] - b[1];
        });
        return stabilizedThis.map((el) => el[0]);
    }

    return stableSort(array, getComparator(order, orderBy));
}

export const sortObjectFunc = (object) => Object.fromEntries(
    Object.entries(object).sort(([, a], [, b]) => a - b)
);


export const handleTableSearchFunc = (tableID) => (event) => {
    const phrase = event.currentTarget.value.toLowerCase();
    let textValue;
    const results = [];
    const table = document.querySelector(`#${tableID}`);
    const trs = Array.from(table.getElementsByTagName('tr'));
    // ? Loop through first tbody's rows
    for (let row = 1; row < trs.length; row += 1) {
        // ? defrowne the row's cells
        const tds = trs[row].getElementsByTagName('td');

        // ? hrowde the row
        trs[row].style.display = 'none';
        results.push('none');
        // ? loop through row cells
        for (let tableCell = 0; tableCell < tds.length; tableCell += 1) {
            textValue = tds[tableCell].textContent || tds[tableCell].innerText;
            // ? if there's a match
            if (textValue.toLowerCase().indexOf(phrase) > -1) {
                results.push(trs[tableCell]);
                //  ? show the row
                trs[row].style.display = '';
            }
        }
    }
};

export const totalFunc = (itemArray) =>
    itemArray.reduce((acc, crv) => parseFloat(acc) + parseFloat(crv), 0);

export const sliceText = (title = '', sliceIndex = 30) =>
    title.length > sliceIndex ? `${title.slice(0, sliceIndex)}...` : title;

export const formatAsMoney = (figure) => {
    let wholeNum;
    let fr;
    let num;
    const value = (n) => Math.round((n + Number.EPSILON) * 10) / 10;
    const money = (number, decPlaces = 2, decSep = '.', thouSep = ' ') => {
        let j;

        const deciPlaces = Number.isNaN(Math.abs(decPlaces)) ? 2 : decPlaces;

        const thouSeparator = typeof thouSep === 'undefined' ? ',' : thouSep;

        const sign = number < 0 ? '-' : '';

        const i = String(
            parseInt((number = Math.abs(Number(number) || 0).toFixed(deciPlaces)), 10)
        );
        // eslint-disable-next-line prefer-const
        j = i.length > 3 ? j % 3 : 0;

        return (
            sign +
            (j ? i.substr(0, j) + thouSeparator : '') +
            i.substr(j).replace(/('.'{3})(?='.')/g, `$1${thouSeparator}`) +
            (deciPlaces
                ? decSep +
                Math.abs(number - i)
                    .toFixed(deciPlaces)
                    .slice(2)
                : '')
        );
    };

    if (preferences.roundFactor) {
        num = value(figure).toFixed(2).split('.');

        if (parseFloat(num[1]) < 25) {
            fr = 0;
            wholeNum = parseFloat(num[0]);
        } else if (parseFloat(num[1]) > 25 && parseFloat(num[1]) <= 75) {
            fr = 50 * 10e-3;
            wholeNum = parseFloat(num[0]);
        } else {
            fr = 0;
            wholeNum = parseFloat(num[0]) + 1;
        }

        return money(wholeNum + fr);
    }
    return money(value(figure));
};

export const toCapitalize = (str) =>
    typeof str === 'string' &&
    str
        .split(' ')
        .map(
            (letter) =>
                letter.toLowerCase().charAt(0).toUpperCase() +
                letter.slice(1).toLowerCase()
        )
        .join(' ');

export const randomDate = () => {
    const date = new Date(
        new Date(2012, 0, 1).getTime() +
        Math.random() * (new Date().getTime() - new Date(2012, 0, 1).getTime())
    );
    const dateArr = date
        .toLocaleDateString('ko-KR')
        .replaceAll('.', '')
        .split(' ');

    return `${dateArr[0]}-${
        dateArr[1].length > 1 ? dateArr[1] : `0${dateArr[1]}`
    }-${dateArr[2].length > 1 ? dateArr[2] : `0${dateArr[2]}`} `;
};

export const array = (n) => {
    if (n < 1) {
        return [];
    }
    const countArray = array(n - 1);
    countArray.push(n);
    return countArray;
};

export const rmItemInList = (index, list = []) => {
    let filtered = [];
    if (index === -1) {
        filtered = filtered.concat(list);
    } else if (index === 0) {
        filtered = filtered.concat(list.slice(1));
    } else if (index === list.length - 1) {
        filtered = filtered.concat(list.slice(0, -1));
    } else if (index > 0) {
        filtered = filtered.concat(list.slice(0, index), list.slice(index + 1));
    }
    return filtered;
};

// ? formart time in 12 hour notation
export const formartAMPM = (date) => {
    let hours = date.getHours();
    let min = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours %= 12;
    hours = hours || 12;
    min = min < 10 ? `0${min}` : min;
    const time = `${hours}:${min} ${ampm}`;
    return time;
};

export const isObjEmpty = (object) =>
    object && Object.keys(object).length === 0;

export const isExisting = (item, setter, list = []) => {
    const selectedIndex = list.indexOf(item);
    let newSelected = [];
    if (selectedIndex === -1) {
        newSelected = [...list, item];
    } else if (selectedIndex === 0) {
        newSelected = newSelected.concat(list.slice(1));
    } else if (selectedIndex === list.length - 1) {
        newSelected = newSelected.concat(list.slice(0, -1));
    } else if (selectedIndex > 0) {
        newSelected = newSelected.concat(
            list.slice(0, selectedIndex),
            list.slice(selectedIndex + 1)
        );
    }
    return setter(() => newSelected);
};
