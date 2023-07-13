import {createFilterOptions, FilterOptionsState} from '@mui/material';
import {SearchBy, SearchData} from "@renderer/interface";

const filterSearch = createFilterOptions({
    matchFrom: 'any',
    stringify: (option: string | SearchData) => JSON.stringify(option),
    ignoreAccents: true,
    ignoreCase: true,
});

interface RequestSearch {
    params: FilterOptionsState<SearchData>;
    options: (SearchData | string)[];
    searchBy: SearchBy;
}

const {hasOwnProperty} = Object.prototype;

const requestSearch = ({params, options, searchBy}: RequestSearch) => {
    let pages = options.filter((field) =>
        hasOwnProperty.call(field, 'pageName')
    );
    const patients = () => {
        const patient = options.filter((field) =>
            hasOwnProperty.call(field, 'gender')
        );
        if (params.inputValue !== '') {
            patient.push({
                address: {house: 'Unknown', city: '', state: ''},
                dateOfBirth: '//00',
                id: undefined,
                gender: 'other',
                name: `ADD PATIENT :  ${params.inputValue}`,
            });
        }
        return patient;
    };

    const drugs = options.filter((field) => hasOwnProperty.call(field, 'code'));

    const filtered = (key: string) => {
        switch (key) {
            case 'drugs':
                return [...filterSearch(drugs, params)];

            case 'pages':
                return [...filterSearch(pages, params)];
            case 'patients':
                return [...filterSearch(patients(), params)];

            default:
                return [
                    ...filterSearch(drugs, params),
                    ...filterSearch(patients(), params),
                    ...filterSearch(pages, params),
                ];
        }
    };
    return filtered(searchBy);
};

export default requestSearch;
