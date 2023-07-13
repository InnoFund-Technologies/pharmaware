import {Pool} from 'pg';
import * as process from "process";

export const client = new Pool({
    connectionString: 'postgresql://postgres:#system32@32@localhost:5432/pharmaware_db'
});

