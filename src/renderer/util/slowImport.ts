type ISlowImport = any;

async function slowImport(promise: ISlowImport): Promise<ISlowImport> {
    return new Promise((resolve) =>
        setTimeout(resolve, 500)
    ).then(() => promise);
}

export default slowImport;
